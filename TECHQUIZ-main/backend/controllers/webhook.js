
const evt = wh.verify(payload, {
    "svix-id": headers["svix-id"],
    "svix-timestamp": headers["svix-timestamp"],
    "svix-signature": headers["svix-signature"],
});
const { type, data } = evt;
console.log("EVENT TYPE:", type);
