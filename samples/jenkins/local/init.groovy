// Local lab bootstrap. Credentials are read from a local Docker secret, never logged.
import jenkins.model.Jenkins
import hudson.model.Node
import hudson.slaves.DumbSlave
import hudson.slaves.JNLPLauncher
import hudson.slaves.RetentionStrategy
import hudson.security.HudsonPrivateSecurityRealm
import hudson.security.FullControlOnceLoggedInAuthorizationStrategy
import jenkins.security.ApiTokenProperty
import org.jenkinsci.plugins.workflow.job.WorkflowJob
import org.jenkinsci.plugins.workflow.cps.CpsScmFlowDefinition
import hudson.plugins.git.GitSCM
import hudson.plugins.git.UserRemoteConfig
import hudson.plugins.git.BranchSpec

def j = Jenkins.get()
j.setNumExecutors(0)
j.setSlaveAgentPort(-1)
def realm = new HudsonPrivateSecurityRealm(false)
j.setSecurityRealm(realm)
def admin = realm.createAccount('blueprint-admin', new File('/run/secrets/admin-password').text.trim())
def auth = new FullControlOnceLoggedInAuthorizationStrategy()
auth.setAllowAnonymousRead(false)
j.setAuthorizationStrategy(auth)
def dir = new File(j.rootDir, 'local-lab')
dir.mkdirs()
def tokenFile = new File(dir, 'api-token')
if (!tokenFile.exists()) {
    def token = admin.getProperty(ApiTokenProperty.class).tokenStore.generateNewToken('local-lab-verification')
    tokenFile.text = token.plainValue
    tokenFile.setReadable(false, false)
    tokenFile.setReadable(true, true)
    admin.save()
}
if (j.getNode('linux-node') == null) {
    def agent = new DumbSlave('linux-node', '/home/jenkins/agent', new JNLPLauncher(true))
    agent.setNumExecutors(1)
    agent.setLabelString('linux-node')
    agent.setMode(Node.Mode.EXCLUSIVE)
    agent.setRetentionStrategy(new RetentionStrategy.Always())
    j.addNode(agent)
}
def secretFile = new File(dir, 'agent-secret')
secretFile.text = j.getNode('linux-node').toComputer().getJnlpMac()
secretFile.setReadable(false, false)
secretFile.setReadable(true, true)
def job = j.getItem('aws-blueprint-course')
if (job == null) {
    job = j.createProject(WorkflowJob.class, 'aws-blueprint-course')
    def scm = new GitSCM(
        [new UserRemoteConfig('https://github.com/reyisjones/aws-blueprint.git', null, null, null)],
        [new BranchSpec('*/main')], false, [], null, null, [])
    job.setDefinition(new CpsScmFlowDefinition(scm, 'samples/jenkins/Jenkinsfile'))
    job.setDescription('Local build-only lab: SCM Jenkinsfile, isolated agent, no AWS credentials.')
    job.save()
}
j.save()
println('AWS Blueprint local controller configured; credentials remain private.')
