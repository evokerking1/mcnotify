# mcnotify
A simple way using webhooks to detect if a new mc version has released to trigger a customizable event.

## How does this work??!?!?!???

It is simple enough: every 5 minutes or so we poll Minecraft's official manifest v2 endpoint and compare it with a version from 5 minutes ago, if there is a new ntry then we fire an event through webhooks to your application

## Channels
### There are 3 available release channels (or types)

- Stable (new stable version such as 26.4, 1.21.11, or 1.20.1)
- Snapshot (Bleeding edge builds aka snapshots such as 26w14a)
- All (Both channels)

# Public URL coming soon!!!
