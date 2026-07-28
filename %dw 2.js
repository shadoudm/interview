%dw 2.0
output application/json

var payloadRoot = payload
//validaciones
var hasId = not isEmpty(payloadRoot.id)
var firstName = not isEmpty(payloadRoot.name.first)
var lastName = not isEmpty(payloadRoot.name.last)
var email = not isEmpty(payloadRoot.email)

var validationErrors = [
    (if(not hasId) "Missing Id" else null),
    (if(not firstName) "Missing firstName" else null),
    (if(not lastName) "Missing LastName" else null),
    (if(not email) "Missing email" else null)
]

var parsedDate = payloadRoot.dob
---
if ( sizeOf(validationErrors) > 0) {
    status: "error",
    errors: validationErrors 
} else {
  "customer": {
    "customerId": payloadRoot.id,
    "firstName": trim(payloadRoot.name.first),
    "lastName": trim(payloadRoot.name.last),
    "fullName": trim(payloadRoot.name.first) ++ trim(payloadRoot.name.last),
    "email": lower(trim(payloadRoot.email)),
    "dateOfBirth": parsedDate,
    "age": 36,
    "address": {
      "street": payloadRoot.line1,
      "city": payloadRoot.city,
      "state": payloadRoot.city,
      "postalCode": payloadRoot.postalCode,
      "country": payloadRoot.country,
    },
    "sourceMeta": {
      "sourceSystem": "CRM-X",
      "receivedAt": "2026-06-18T00:00:00Z"
    }
  }
}