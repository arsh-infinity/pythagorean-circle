# P8: Coldframe

I read the README, deployment file and parts of the source. I did not run it, and I did not look for or contact your live instances.

## Most important

1. **You are sharing before you have findings.** Two instances, one day, and only generic scanners. The question that motivates the project, "what would people try against a convincing fake?", has no answer yet. Either wait a few weeks and lead with data, or present this clearly as a tool release: "I built this, here is how to run it, results to follow".

2. **"Resembled perfectly" is contradicted by your own README.** Its limitations section says interaction is shallow, some paths and responses are plausible guesses, one vendor address prefix is a placeholder, public code can be recognised, and cloud addresses look suspicious. Replace "perfectly" with "matches the headers, titles and certificate fields I could verify". Careful readers in security will trust the modest version far more.

3. **Being accepted by Shodan is weak evidence.** It shows that one automated classifier wasn't suspicious. It doesn't show that a person who knows these controllers would be fooled. State what Shodan displayed, when, and whether the label could change. Better still, ask a refrigeration technician to try it and report what gave it away.

4. **Publishing may reduce its value.** Once the code and post are public, defenders and attackers can both study it. Explain your thinking: is the goal to catch opportunistic attackers, who won't check, or skilled ones, who will? Say which, and don't imply both.

5. **The version you imitate limits what you can learn.** The README says the Danfoss persona reports patched firmware, so the login bypass is logged but never succeeds. The post says the project recognises that bypass and separately says "Letting them in". Readers will assume the bypass works. Clarify that only weak default logins open the dashboard, and explain why you chose a patched version, since it may make some attackers lose interest.

## Unclear

- **"The events on industrial fridge installations in the past weeks"** needs a sentence and a source. The README says attackers broke into controllers across Europe and forced defrost cycles. Most readers won't know this, and it's the strongest reason to care. Link a reliable report.
- **What is new here?** You build on `eppser/danfoss-ak-sm-decoy` and published research. The README explains the difference: closer web fingerprints, exploit recognition and a second vendor. Put that in the post. Also compare it with Conpot, the established industrial-control honeypot (from memory).
- **Scope.** The README now includes a third persona, a Carel card with several services. The post mentions two. Update it.
- **Who should run it?** Researchers, supermarket operators, security teams? For an operator, a decoy inside their own network could be more useful than one on the internet. Do you support that use?

## Safety and responsibility

- **Reassure people about containment.** The README does this well: no command execution, a non-root container, a read-only filesystem and limits on connections. The post gives only "Nothing behind it is real". Add one sentence, and recommend a separate server with nothing else on it.
- **Outbound traffic.** The README advises blocking outgoing connections, but the quick cloud setup leaves the provider's firewall to the user. Make that step impossible to miss.
- **Personal data.** Logs contain IP addresses and attempted passwords. In Europe that raises data-protection questions. Give a suggested retention period and advice on sharing logs.
- **Vendor names.** The project imitates real vendors' login pages. You sensibly leave their artwork out, but say that the project is unaffiliated, and note that users are responsible for vendor files they add.
- **Hosting rules.** Some providers restrict honeypots. Tell users to check before pasting in the setup file.
- **Sharing findings.** What will you do if you see a new exploit? State a plan, such as notifying the vendor or a national CERT. It would show the project has a purpose beyond curiosity.

## Evidence to add

- A short, anonymised log extract showing a visit, a login and a dashboard action. If nobody has done it yet, use your own test and label it.
- One screenshot of the fake dashboard. It's the most memorable part and the post has no picture.
- A table separating what was verified against real units, what came from manuals, and what was guessed. Much of this is already scattered through the README.
- After a few weeks: number of sources, share that were known scanners, login attempts, and time from exposure to first contact. Compare with a plain web server as a control, or you can't tell which traffic was aimed at fridges.

## The post itself

- The header order and "exactly 8,202 bytes" details are fun for specialists, but they come before readers understand why imitation matters. Explain the purpose first: scanners and attackers use such details to choose targets.
- "One Python file using only the standard library" is a good selling point, although a file of nearly 1,700 lines will draw questions about reviewability. Have the reasons ready: easy to inspect, easy to deploy, no dependencies.
- `refrigerator.census.shodan.io` is a charming detail. Keep it, but don't let it stand in for a result.
- Fix "(an not as honeypots)" and "Both of them are recognized on Shodan as real ones".
- "Letting them in" needs one more line saying what a visitor can do and what you record.

## Questions to expect

- Has any human interacted with it yet?
- How do you tell a curious researcher from an attacker?
- Can it send events to a SIEM or an alerting service?
- Will you publish the collected data?
- What should an operator with a real exposed controller do today? Answer this in the post: take it off the public internet, change default passwords and update the firmware.
