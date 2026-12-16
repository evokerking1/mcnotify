# Format 

## Full
```json
{
  "type": "minecraft.{channel}.new",
  "timestamp": "{timestamp}",
  "data": {
    "id": "{randomUuid}",
    "channel": "{currentChannel}",
    "versionNumber": "{newVersionNumber}",
    "previousVersion": "{previousVersionNumber}"
  }
}
```

## Lite
```json
{
  "type": "minecraft.{channel}.new",
  "timestamp": "{timestamp}",
  "data": {
    "id": "{randomUuid}"
  }
}
```
