// One email. A send can break.
// SMTP cannot say "you already sent this".
export function decide({ receipt, reply, network }) {
  if (receipt) return 'recorded' //@recorded
  if (reply === 250) return 'sent' //@sent
  if (reply >= 500) return 'rejected' //@rejected

  // The server clearly did not take it.
  if (reply >= 400 || network === 'refused') {
    return 'retry' //@retry
  }

  // It may have arrived. A person decides.
  return 'ask' //@ask
}
