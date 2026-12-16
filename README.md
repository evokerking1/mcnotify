# mcnotify
A simple way using webhooks to detect if a new mc version has released to trigger a customizable event.

## How does this work??!?!?!???

It is simple enough: every 5 minutes or so we poll Minecraft's official manifest v2 endpoint and compare it with a version from 5 minutes ago, if there is a new entry then we fire an event through webhooks to your application

## Channels
### There are 3 available release channels (or types)

- Stable (new stable version such as 26.4, 1.21.11, or 1.20.1)
- Snapshot (Bleeding edge builds aka snapshots such as 26w14a)
- All (Both channels)

### Variants
All channels have two variants.

Why variants? Because some app's might need specific metadata such as the new version and such. Whilst others just wish to know when a new version comes out not caring about the current version.

- Full (Contains the previous version and the new version number)
- Lite (Just says hey new version out with out the specifics)

### The data format can be found [here](https://github.com/evokerking1/mcnotify/blob/Master/docs/format.md)
# Public URL coming soon!!!
