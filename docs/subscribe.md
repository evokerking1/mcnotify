# The subscription system

For the service to know of your app's existence, then send a request to /api/v1/subscribe/new?webhook=<yourwebhookurl>&channel=<channel>&<variant>. It should return a 200 oK response
alongside a field called uuid

### YOU MUST SAVE THE UUID, OR ELSE MCNOTIFY WILL PURGE YOUR WEBHOOK WITHOUT WARNING UNLESS YOU PING THE SERVICE EVERY SO OFTEN

Example response:
```json
{
  "status": "200",
  "uuid": "5c64eff1-b94c-42dd-add2-5d1abfdec11c",
  "channel": "<your subscribed channel>",
  "variant": "<your requested variant>"
}
```

## Update

Every so often send a request to /api/v1/subscribe/ping?uuid=<youruuidprovidedfromtheaboveresponse>

Example response
```json
{
  "status": "200",
  "uuid": "<your uuid>"
}
```

# Unsubscribing

## As your app shuts down, please send a request to /api/v1/subscribe/unsubscribe?uuid="<your uuid>"

### This is to help reduce unneeded attempts to deliver notifications to your server/service
