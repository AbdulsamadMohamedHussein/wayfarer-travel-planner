# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createUserData, createTrip, createActivity, createExpense, createDocument, createTripMember, updateUser, updateTrip, updateActivity, updateExpense } from '@dataconnect/generated';


// Operation CreateUserData: 
const { data } = await CreateUserData(dataConnect);

// Operation CreateTrip: 
const { data } = await CreateTrip(dataConnect);

// Operation CreateActivity:  For variables, look at type CreateActivityVars in ../index.d.ts
const { data } = await CreateActivity(dataConnect, createActivityVars);

// Operation CreateExpense:  For variables, look at type CreateExpenseVars in ../index.d.ts
const { data } = await CreateExpense(dataConnect, createExpenseVars);

// Operation CreateDocument:  For variables, look at type CreateDocumentVars in ../index.d.ts
const { data } = await CreateDocument(dataConnect, createDocumentVars);

// Operation CreateTripMember:  For variables, look at type CreateTripMemberVars in ../index.d.ts
const { data } = await CreateTripMember(dataConnect, createTripMemberVars);

// Operation UpdateUser:  For variables, look at type UpdateUserVars in ../index.d.ts
const { data } = await UpdateUser(dataConnect, updateUserVars);

// Operation UpdateTrip:  For variables, look at type UpdateTripVars in ../index.d.ts
const { data } = await UpdateTrip(dataConnect, updateTripVars);

// Operation UpdateActivity:  For variables, look at type UpdateActivityVars in ../index.d.ts
const { data } = await UpdateActivity(dataConnect, updateActivityVars);

// Operation UpdateExpense:  For variables, look at type UpdateExpenseVars in ../index.d.ts
const { data } = await UpdateExpense(dataConnect, updateExpenseVars);


```