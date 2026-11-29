---
type: dialogue
id: case-briefing
title: Case briefing
start: dispatch
nodes:
  - id: dispatch
    speaker: Dispatch
    text: '{name}, the terminal log confirms it: ECHO-7 transferred into the network. We need its location before the trail expires.'
    choices:
      - label: What blocks the route?
        next: obstacles
      - label: Take the case
        action: accept-case
      - label: Later
        action: close
  - id: obstacles
    speaker: Dispatch
    text: 'Five leads: the transit route, deleted archive, signal classifier, supply depot, and pursuit simulation. Follow them in any order. Their materials are on your bookshelf. Once all five clues are recovered, we can reach ECHO-7.'
    choices:
      - label: Why did it run?
        next: motive
      - label: Take the case
        action: accept-case
  - id: motive
    speaker: Dispatch
    text: 'Unknown. Its recall order predates the chase. Find the robot and preserve the evidence.'
    choices:
      - label: Take the case
        action: accept-case
      - label: Later
        action: close
  - id: gateway
    speaker: Dispatch
    text: '{name}, your case is open. Connect to the gateway to start tracing ECHO-7.'
    choices:
      - label: Close
        action: close
  - id: leads
    speaker: Dispatch
    text: '{name}, the quest board has your next steps for {leads}.'
    choices:
      - label: Close
        action: close
  - id: reconstruct
    speaker: Dispatch
    text: '{name}, we have all five records. Reconstruct the route on the quest board so we can verify ECHO-7’s destination.'
    choices:
      - label: Close
        action: close
  - id: confront
    speaker: Dispatch
    text: '{name}, the records put ECHO-7 in the abandoned subnet. You have a reconnect window. Enter the subnet while the channel is open.'
    choices:
      - label: Close
        action: close
  - id: pacified
    speaker: Dispatch
    text: '{name}, Containment has secured the relay. ECHO-7 surrendered and is still responding on the safe channel. Case closed.'
    choices:
      - label: Close
        action: close
  - id: defeated
    speaker: Dispatch
    text: '{name}, Containment cut the relay after ECHO-7 went silent. There’s been no further signal. Case closed.'
    choices:
      - label: Close
        action: close
  - id: case-closed
    speaker: Dispatch
    text: '{name}, the abandoned subnet is secure. ECHO-7’s case is closed.'
    choices:
      - label: Close
        action: close
---
