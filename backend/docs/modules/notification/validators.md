# Notification Validators

All the validators of the [Notification module](module.md).

## getNotificationValidator

```ts
const getNotificationValidator = z.object({
  params: z.object({
    notificationId: z.string(),
  }),
})
```

## createNotificationValidator

```ts
const createNotificationValidator = z.object({
  body: z.object({
    title: z.string(),
    content: z.string(),
    userId: z.string().optional(),
  }),
})
```

## updateNotificationValidator

```ts
const updateNotificationValidator = z.object({
  params: z.object({
    notificationId: z.string(),
  }),
})
```

## removeMultipleNotificationsValidator

```ts
const removeMultipleNotificationsValidator = z.object({
  body: z.object({
    title: z.string(),
  }),
})
```

## deleteNotificationValidator

```ts
const deleteNotificationValidator = z.object({
  params: z.object({
    notificationId: z.string(),
  }),
})
```
