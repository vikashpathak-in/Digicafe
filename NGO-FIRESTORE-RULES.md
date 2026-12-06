# DigiCafe NGO enquiries: Firestore rules addition

Merge this match block into the existing Firestore rules for project `digicafe-ee519`. Do not replace the complete ruleset with this file: the existing DigiCafe client portal, CRM, service requests, newsletter and admin features must retain their current rules.

```firestore
match /ngoEnquiries/{enquiryId} {
  // Public website visitors may submit a new enquiry only.
  // They cannot read, list, update or delete enquiries.
  allow create: if
    request.resource.data.keys().hasOnly([
      'name', 'email', 'phone', 'organisation', 'entityType',
      'state', 'service', 'message', 'consent', 'source',
      'status', 'createdAt', 'updatedAt'
    ]) &&
    request.resource.data.keys().hasAll([
      'name', 'email', 'phone', 'entityType', 'state',
      'service', 'message', 'consent', 'source',
      'status', 'createdAt', 'updatedAt'
    ]) &&
    request.resource.data.name is string &&
    request.resource.data.name.size() > 0 &&
    request.resource.data.name.size() <= 100 &&
    request.resource.data.email is string &&
    request.resource.data.email.size() <= 150 &&
    request.resource.data.phone is string &&
    request.resource.data.phone.size() <= 20 &&
    request.resource.data.organisation is string &&
    request.resource.data.organisation.size() <= 150 &&
    request.resource.data.entityType is string &&
    request.resource.data.entityType.size() <= 80 &&
    request.resource.data.state is string &&
    request.resource.data.state.size() <= 80 &&
    request.resource.data.service is string &&
    request.resource.data.service.size() <= 100 &&
    request.resource.data.message is string &&
    request.resource.data.message.size() > 0 &&
    request.resource.data.message.size() <= 2000 &&
    request.resource.data.consent == 'on' &&
    request.resource.data.source == 'ngo-services-page' &&
    request.resource.data.status == 'New' &&
    request.resource.data.createdAt == request.time &&
    request.resource.data.updatedAt == request.time;

  // Only the designated DigiCafe administrator can read and manage enquiries.
  allow read, update, delete: if
    request.auth != null &&
    request.auth.token.email == 'vikashpathak.mgmt@gmail.com' &&
    request.auth.token.email_verified == true;

  // Do not allow admin updates to rewrite the original contact/enquiry fields.
  // Admin updates are limited to workflow and internal quotation fields.
  allow update: if
    request.auth != null &&
    request.auth.token.email == 'vikashpathak.mgmt@gmail.com' &&
    request.auth.token.email_verified == true &&
    request.resource.data.diff(resource.data).affectedKeys().hasOnly([
      'status', 'quotedFee', 'internalNotes', 'updatedAt', 'lastUpdatedBy'
    ]) &&
    request.resource.data.status in [
      'New', 'Contacted', 'Quotation Sent', 'In Progress',
      'Waiting for Documents', 'Completed', 'Closed'
    ] &&
    request.resource.data.updatedAt == request.time &&
    request.resource.data.lastUpdatedBy == request.auth.token.email;
}
```

Important: Firestore combines matching allow statements with logical OR. If a broader existing rule already grants public reads or writes to every document, that broader rule can bypass these restrictions. Review the full ruleset and test with the Firebase Emulator or Rules Playground before launch. Consider App Check and rate limiting to reduce automated spam.