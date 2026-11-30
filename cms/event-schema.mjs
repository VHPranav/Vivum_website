// Include this definition in Sanity Studio's schema.types.
const required = (rule) => rule.required();

const event = {
  name: "event",
  title: "Event",
  type: "document",
  initialValue: { language: "en", approved: false, archived: false },
  fields: [
    { name: "title", title: "Event title", type: "string", validation: required },
    { name: "description", title: "Description", type: "text", validation: required },
    { name: "startsAt", title: "Start date and time (include the event time zone)", type: "datetime", validation: required },
    { name: "venue", title: "Venue or online", type: "string", validation: required },
    { name: "language", title: "Language", type: "string", options: { list: [{ title: "English", value: "en" }, { title: "Montenegrin", value: "me" }] }, validation: required },
    { name: "approved", title: "Approved for website publication", type: "boolean" },
    { name: "archived", title: "Archived", type: "boolean" },
  ],
};

export default event;
