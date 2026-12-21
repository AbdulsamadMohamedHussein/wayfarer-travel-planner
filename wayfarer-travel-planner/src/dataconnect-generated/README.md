# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetMyUser*](#getmyuser)
  - [*GetTrip*](#gettrip)
  - [*ListTrips*](#listtrips)
  - [*ListActivities*](#listactivities)
  - [*ListExpenses*](#listexpenses)
  - [*ListDocuments*](#listdocuments)
  - [*ListTripMembers*](#listtripmembers)
- [**Mutations**](#mutations)
  - [*CreateUserData*](#createuserdata)
  - [*CreateTrip*](#createtrip)
  - [*CreateActivity*](#createactivity)
  - [*CreateExpense*](#createexpense)
  - [*CreateDocument*](#createdocument)
  - [*CreateTripMember*](#createtripmember)
  - [*UpdateUser*](#updateuser)
  - [*UpdateTrip*](#updatetrip)
  - [*UpdateActivity*](#updateactivity)
  - [*UpdateExpense*](#updateexpense)
  - [*UpdateDocument*](#updatedocument)
  - [*UpdateTripMember*](#updatetripmember)
  - [*DeleteUser*](#deleteuser)
  - [*DeleteTrip*](#deletetrip)
  - [*DeleteActivity*](#deleteactivity)
  - [*DeleteExpense*](#deleteexpense)
  - [*DeleteDocument*](#deletedocument)
  - [*DeleteTripMember*](#deletetripmember)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetMyUser
You can execute the `GetMyUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMyUser(options?: ExecuteQueryOptions): QueryPromise<GetMyUserData, undefined>;

interface GetMyUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyUserData, undefined>;
}
export const getMyUserRef: GetMyUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMyUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetMyUserData, undefined>;

interface GetMyUserRef {
  ...
  (dc: DataConnect): QueryRef<GetMyUserData, undefined>;
}
export const getMyUserRef: GetMyUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMyUserRef:
```typescript
const name = getMyUserRef.operationName;
console.log(name);
```

### Variables
The `GetMyUser` query has no variables.
### Return Type
Recall that executing the `GetMyUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMyUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetMyUserData {
  user?: {
    displayName: string;
    email: string;
  };
}
```
### Using `GetMyUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMyUser } from '@dataconnect/generated';


// Call the `getMyUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMyUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMyUser(dataConnect);

console.log(data.user);

// Or, you can use the `Promise` API.
getMyUser().then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetMyUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMyUserRef } from '@dataconnect/generated';


// Call the `getMyUserRef()` function to get a reference to the query.
const ref = getMyUserRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMyUserRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

## GetTrip
You can execute the `GetTrip` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getTrip(vars: GetTripVariables, options?: ExecuteQueryOptions): QueryPromise<GetTripData, GetTripVariables>;

interface GetTripRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTripVariables): QueryRef<GetTripData, GetTripVariables>;
}
export const getTripRef: GetTripRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTrip(dc: DataConnect, vars: GetTripVariables, options?: ExecuteQueryOptions): QueryPromise<GetTripData, GetTripVariables>;

interface GetTripRef {
  ...
  (dc: DataConnect, vars: GetTripVariables): QueryRef<GetTripData, GetTripVariables>;
}
export const getTripRef: GetTripRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTripRef:
```typescript
const name = getTripRef.operationName;
console.log(name);
```

### Variables
The `GetTrip` query requires an argument of type `GetTripVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTripVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetTrip` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTripData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTripData {
  trip?: {
    title: string;
    destination?: string | null;
  };
}
```
### Using `GetTrip`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTrip, GetTripVariables } from '@dataconnect/generated';

// The `GetTrip` query requires an argument of type `GetTripVariables`:
const getTripVars: GetTripVariables = {
  id: ..., 
};

// Call the `getTrip()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTrip(getTripVars);
// Variables can be defined inline as well.
const { data } = await getTrip({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTrip(dataConnect, getTripVars);

console.log(data.trip);

// Or, you can use the `Promise` API.
getTrip(getTripVars).then((response) => {
  const data = response.data;
  console.log(data.trip);
});
```

### Using `GetTrip`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTripRef, GetTripVariables } from '@dataconnect/generated';

// The `GetTrip` query requires an argument of type `GetTripVariables`:
const getTripVars: GetTripVariables = {
  id: ..., 
};

// Call the `getTripRef()` function to get a reference to the query.
const ref = getTripRef(getTripVars);
// Variables can be defined inline as well.
const ref = getTripRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTripRef(dataConnect, getTripVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.trip);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.trip);
});
```

## ListTrips
You can execute the `ListTrips` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTrips(options?: ExecuteQueryOptions): QueryPromise<ListTripsData, undefined>;

interface ListTripsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListTripsData, undefined>;
}
export const listTripsRef: ListTripsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTrips(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListTripsData, undefined>;

interface ListTripsRef {
  ...
  (dc: DataConnect): QueryRef<ListTripsData, undefined>;
}
export const listTripsRef: ListTripsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTripsRef:
```typescript
const name = listTripsRef.operationName;
console.log(name);
```

### Variables
The `ListTrips` query has no variables.
### Return Type
Recall that executing the `ListTrips` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTripsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTripsData {
  trips: ({
    title: string;
    destination?: string | null;
  })[];
}
```
### Using `ListTrips`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTrips } from '@dataconnect/generated';


// Call the `listTrips()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTrips();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTrips(dataConnect);

console.log(data.trips);

// Or, you can use the `Promise` API.
listTrips().then((response) => {
  const data = response.data;
  console.log(data.trips);
});
```

### Using `ListTrips`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTripsRef } from '@dataconnect/generated';


// Call the `listTripsRef()` function to get a reference to the query.
const ref = listTripsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTripsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.trips);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.trips);
});
```

## ListActivities
You can execute the `ListActivities` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listActivities(vars: ListActivitiesVariables, options?: ExecuteQueryOptions): QueryPromise<ListActivitiesData, ListActivitiesVariables>;

interface ListActivitiesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListActivitiesVariables): QueryRef<ListActivitiesData, ListActivitiesVariables>;
}
export const listActivitiesRef: ListActivitiesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listActivities(dc: DataConnect, vars: ListActivitiesVariables, options?: ExecuteQueryOptions): QueryPromise<ListActivitiesData, ListActivitiesVariables>;

interface ListActivitiesRef {
  ...
  (dc: DataConnect, vars: ListActivitiesVariables): QueryRef<ListActivitiesData, ListActivitiesVariables>;
}
export const listActivitiesRef: ListActivitiesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listActivitiesRef:
```typescript
const name = listActivitiesRef.operationName;
console.log(name);
```

### Variables
The `ListActivities` query requires an argument of type `ListActivitiesVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListActivitiesVariables {
  tripId: UUIDString;
}
```
### Return Type
Recall that executing the `ListActivities` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListActivitiesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListActivitiesData {
  activities: ({
    title: string;
    startTime: TimestampString;
  })[];
}
```
### Using `ListActivities`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listActivities, ListActivitiesVariables } from '@dataconnect/generated';

// The `ListActivities` query requires an argument of type `ListActivitiesVariables`:
const listActivitiesVars: ListActivitiesVariables = {
  tripId: ..., 
};

// Call the `listActivities()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listActivities(listActivitiesVars);
// Variables can be defined inline as well.
const { data } = await listActivities({ tripId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listActivities(dataConnect, listActivitiesVars);

console.log(data.activities);

// Or, you can use the `Promise` API.
listActivities(listActivitiesVars).then((response) => {
  const data = response.data;
  console.log(data.activities);
});
```

### Using `ListActivities`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listActivitiesRef, ListActivitiesVariables } from '@dataconnect/generated';

// The `ListActivities` query requires an argument of type `ListActivitiesVariables`:
const listActivitiesVars: ListActivitiesVariables = {
  tripId: ..., 
};

// Call the `listActivitiesRef()` function to get a reference to the query.
const ref = listActivitiesRef(listActivitiesVars);
// Variables can be defined inline as well.
const ref = listActivitiesRef({ tripId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listActivitiesRef(dataConnect, listActivitiesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.activities);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.activities);
});
```

## ListExpenses
You can execute the `ListExpenses` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listExpenses(vars: ListExpensesVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesData, ListExpensesVariables>;

interface ListExpensesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListExpensesVariables): QueryRef<ListExpensesData, ListExpensesVariables>;
}
export const listExpensesRef: ListExpensesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listExpenses(dc: DataConnect, vars: ListExpensesVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesData, ListExpensesVariables>;

interface ListExpensesRef {
  ...
  (dc: DataConnect, vars: ListExpensesVariables): QueryRef<ListExpensesData, ListExpensesVariables>;
}
export const listExpensesRef: ListExpensesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listExpensesRef:
```typescript
const name = listExpensesRef.operationName;
console.log(name);
```

### Variables
The `ListExpenses` query requires an argument of type `ListExpensesVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListExpensesVariables {
  tripId: UUIDString;
}
```
### Return Type
Recall that executing the `ListExpenses` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListExpensesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListExpensesData {
  expenses: ({
    amount: number;
    description: string;
  })[];
}
```
### Using `ListExpenses`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listExpenses, ListExpensesVariables } from '@dataconnect/generated';

// The `ListExpenses` query requires an argument of type `ListExpensesVariables`:
const listExpensesVars: ListExpensesVariables = {
  tripId: ..., 
};

// Call the `listExpenses()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listExpenses(listExpensesVars);
// Variables can be defined inline as well.
const { data } = await listExpenses({ tripId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listExpenses(dataConnect, listExpensesVars);

console.log(data.expenses);

// Or, you can use the `Promise` API.
listExpenses(listExpensesVars).then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

### Using `ListExpenses`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listExpensesRef, ListExpensesVariables } from '@dataconnect/generated';

// The `ListExpenses` query requires an argument of type `ListExpensesVariables`:
const listExpensesVars: ListExpensesVariables = {
  tripId: ..., 
};

// Call the `listExpensesRef()` function to get a reference to the query.
const ref = listExpensesRef(listExpensesVars);
// Variables can be defined inline as well.
const ref = listExpensesRef({ tripId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listExpensesRef(dataConnect, listExpensesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.expenses);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.expenses);
});
```

## ListDocuments
You can execute the `ListDocuments` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listDocuments(vars: ListDocumentsVariables, options?: ExecuteQueryOptions): QueryPromise<ListDocumentsData, ListDocumentsVariables>;

interface ListDocumentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListDocumentsVariables): QueryRef<ListDocumentsData, ListDocumentsVariables>;
}
export const listDocumentsRef: ListDocumentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listDocuments(dc: DataConnect, vars: ListDocumentsVariables, options?: ExecuteQueryOptions): QueryPromise<ListDocumentsData, ListDocumentsVariables>;

interface ListDocumentsRef {
  ...
  (dc: DataConnect, vars: ListDocumentsVariables): QueryRef<ListDocumentsData, ListDocumentsVariables>;
}
export const listDocumentsRef: ListDocumentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listDocumentsRef:
```typescript
const name = listDocumentsRef.operationName;
console.log(name);
```

### Variables
The `ListDocuments` query requires an argument of type `ListDocumentsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListDocumentsVariables {
  tripId: UUIDString;
}
```
### Return Type
Recall that executing the `ListDocuments` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListDocumentsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListDocumentsData {
  documents: ({
    title: string;
    storageUrl: string;
  })[];
}
```
### Using `ListDocuments`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listDocuments, ListDocumentsVariables } from '@dataconnect/generated';

// The `ListDocuments` query requires an argument of type `ListDocumentsVariables`:
const listDocumentsVars: ListDocumentsVariables = {
  tripId: ..., 
};

// Call the `listDocuments()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listDocuments(listDocumentsVars);
// Variables can be defined inline as well.
const { data } = await listDocuments({ tripId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listDocuments(dataConnect, listDocumentsVars);

console.log(data.documents);

// Or, you can use the `Promise` API.
listDocuments(listDocumentsVars).then((response) => {
  const data = response.data;
  console.log(data.documents);
});
```

### Using `ListDocuments`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listDocumentsRef, ListDocumentsVariables } from '@dataconnect/generated';

// The `ListDocuments` query requires an argument of type `ListDocumentsVariables`:
const listDocumentsVars: ListDocumentsVariables = {
  tripId: ..., 
};

// Call the `listDocumentsRef()` function to get a reference to the query.
const ref = listDocumentsRef(listDocumentsVars);
// Variables can be defined inline as well.
const ref = listDocumentsRef({ tripId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listDocumentsRef(dataConnect, listDocumentsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.documents);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.documents);
});
```

## ListTripMembers
You can execute the `ListTripMembers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTripMembers(vars: ListTripMembersVariables, options?: ExecuteQueryOptions): QueryPromise<ListTripMembersData, ListTripMembersVariables>;

interface ListTripMembersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTripMembersVariables): QueryRef<ListTripMembersData, ListTripMembersVariables>;
}
export const listTripMembersRef: ListTripMembersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTripMembers(dc: DataConnect, vars: ListTripMembersVariables, options?: ExecuteQueryOptions): QueryPromise<ListTripMembersData, ListTripMembersVariables>;

interface ListTripMembersRef {
  ...
  (dc: DataConnect, vars: ListTripMembersVariables): QueryRef<ListTripMembersData, ListTripMembersVariables>;
}
export const listTripMembersRef: ListTripMembersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTripMembersRef:
```typescript
const name = listTripMembersRef.operationName;
console.log(name);
```

### Variables
The `ListTripMembers` query requires an argument of type `ListTripMembersVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTripMembersVariables {
  tripId: UUIDString;
}
```
### Return Type
Recall that executing the `ListTripMembers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTripMembersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTripMembersData {
  tripMembers: ({
    user: {
      displayName: string;
    };
    role: string;
  })[];
}
```
### Using `ListTripMembers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTripMembers, ListTripMembersVariables } from '@dataconnect/generated';

// The `ListTripMembers` query requires an argument of type `ListTripMembersVariables`:
const listTripMembersVars: ListTripMembersVariables = {
  tripId: ..., 
};

// Call the `listTripMembers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTripMembers(listTripMembersVars);
// Variables can be defined inline as well.
const { data } = await listTripMembers({ tripId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTripMembers(dataConnect, listTripMembersVars);

console.log(data.tripMembers);

// Or, you can use the `Promise` API.
listTripMembers(listTripMembersVars).then((response) => {
  const data = response.data;
  console.log(data.tripMembers);
});
```

### Using `ListTripMembers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTripMembersRef, ListTripMembersVariables } from '@dataconnect/generated';

// The `ListTripMembers` query requires an argument of type `ListTripMembersVariables`:
const listTripMembersVars: ListTripMembersVariables = {
  tripId: ..., 
};

// Call the `listTripMembersRef()` function to get a reference to the query.
const ref = listTripMembersRef(listTripMembersVars);
// Variables can be defined inline as well.
const ref = listTripMembersRef({ tripId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTripMembersRef(dataConnect, listTripMembersVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tripMembers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tripMembers);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUserData
You can execute the `CreateUserData` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createUserData(): MutationPromise<CreateUserDataData, undefined>;

interface CreateUserDataRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserDataData, undefined>;
}
export const createUserDataRef: CreateUserDataRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUserData(dc: DataConnect): MutationPromise<CreateUserDataData, undefined>;

interface CreateUserDataRef {
  ...
  (dc: DataConnect): MutationRef<CreateUserDataData, undefined>;
}
export const createUserDataRef: CreateUserDataRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserDataRef:
```typescript
const name = createUserDataRef.operationName;
console.log(name);
```

### Variables
The `CreateUserData` mutation has no variables.
### Return Type
Recall that executing the `CreateUserData` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserDataData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserDataData {
  user_insert: User_Key;
}
```
### Using `CreateUserData`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUserData } from '@dataconnect/generated';


// Call the `createUserData()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUserData();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUserData(dataConnect);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUserData().then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUserData`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserDataRef } from '@dataconnect/generated';


// Call the `createUserDataRef()` function to get a reference to the mutation.
const ref = createUserDataRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserDataRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## CreateTrip
You can execute the `CreateTrip` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTrip(): MutationPromise<CreateTripData, undefined>;

interface CreateTripRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateTripData, undefined>;
}
export const createTripRef: CreateTripRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTrip(dc: DataConnect): MutationPromise<CreateTripData, undefined>;

interface CreateTripRef {
  ...
  (dc: DataConnect): MutationRef<CreateTripData, undefined>;
}
export const createTripRef: CreateTripRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTripRef:
```typescript
const name = createTripRef.operationName;
console.log(name);
```

### Variables
The `CreateTrip` mutation has no variables.
### Return Type
Recall that executing the `CreateTrip` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTripData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTripData {
  trip_insert: Trip_Key;
}
```
### Using `CreateTrip`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTrip } from '@dataconnect/generated';


// Call the `createTrip()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTrip();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTrip(dataConnect);

console.log(data.trip_insert);

// Or, you can use the `Promise` API.
createTrip().then((response) => {
  const data = response.data;
  console.log(data.trip_insert);
});
```

### Using `CreateTrip`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTripRef } from '@dataconnect/generated';


// Call the `createTripRef()` function to get a reference to the mutation.
const ref = createTripRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTripRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.trip_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.trip_insert);
});
```

## CreateActivity
You can execute the `CreateActivity` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createActivity(vars: CreateActivityVariables): MutationPromise<CreateActivityData, CreateActivityVariables>;

interface CreateActivityRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateActivityVariables): MutationRef<CreateActivityData, CreateActivityVariables>;
}
export const createActivityRef: CreateActivityRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createActivity(dc: DataConnect, vars: CreateActivityVariables): MutationPromise<CreateActivityData, CreateActivityVariables>;

interface CreateActivityRef {
  ...
  (dc: DataConnect, vars: CreateActivityVariables): MutationRef<CreateActivityData, CreateActivityVariables>;
}
export const createActivityRef: CreateActivityRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createActivityRef:
```typescript
const name = createActivityRef.operationName;
console.log(name);
```

### Variables
The `CreateActivity` mutation requires an argument of type `CreateActivityVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateActivityVariables {
  tripId: UUIDString;
  title: string;
  startTime: TimestampString;
}
```
### Return Type
Recall that executing the `CreateActivity` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateActivityData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateActivityData {
  activity_insert: Activity_Key;
}
```
### Using `CreateActivity`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createActivity, CreateActivityVariables } from '@dataconnect/generated';

// The `CreateActivity` mutation requires an argument of type `CreateActivityVariables`:
const createActivityVars: CreateActivityVariables = {
  tripId: ..., 
  title: ..., 
  startTime: ..., 
};

// Call the `createActivity()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createActivity(createActivityVars);
// Variables can be defined inline as well.
const { data } = await createActivity({ tripId: ..., title: ..., startTime: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createActivity(dataConnect, createActivityVars);

console.log(data.activity_insert);

// Or, you can use the `Promise` API.
createActivity(createActivityVars).then((response) => {
  const data = response.data;
  console.log(data.activity_insert);
});
```

### Using `CreateActivity`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createActivityRef, CreateActivityVariables } from '@dataconnect/generated';

// The `CreateActivity` mutation requires an argument of type `CreateActivityVariables`:
const createActivityVars: CreateActivityVariables = {
  tripId: ..., 
  title: ..., 
  startTime: ..., 
};

// Call the `createActivityRef()` function to get a reference to the mutation.
const ref = createActivityRef(createActivityVars);
// Variables can be defined inline as well.
const ref = createActivityRef({ tripId: ..., title: ..., startTime: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createActivityRef(dataConnect, createActivityVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.activity_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.activity_insert);
});
```

## CreateExpense
You can execute the `CreateExpense` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createExpense(vars: CreateExpenseVariables): MutationPromise<CreateExpenseData, CreateExpenseVariables>;

interface CreateExpenseRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateExpenseVariables): MutationRef<CreateExpenseData, CreateExpenseVariables>;
}
export const createExpenseRef: CreateExpenseRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createExpense(dc: DataConnect, vars: CreateExpenseVariables): MutationPromise<CreateExpenseData, CreateExpenseVariables>;

interface CreateExpenseRef {
  ...
  (dc: DataConnect, vars: CreateExpenseVariables): MutationRef<CreateExpenseData, CreateExpenseVariables>;
}
export const createExpenseRef: CreateExpenseRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createExpenseRef:
```typescript
const name = createExpenseRef.operationName;
console.log(name);
```

### Variables
The `CreateExpense` mutation requires an argument of type `CreateExpenseVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateExpenseVariables {
  tripId: UUIDString;
  amount: number;
  description: string;
}
```
### Return Type
Recall that executing the `CreateExpense` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateExpenseData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateExpenseData {
  expense_insert: Expense_Key;
}
```
### Using `CreateExpense`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createExpense, CreateExpenseVariables } from '@dataconnect/generated';

// The `CreateExpense` mutation requires an argument of type `CreateExpenseVariables`:
const createExpenseVars: CreateExpenseVariables = {
  tripId: ..., 
  amount: ..., 
  description: ..., 
};

// Call the `createExpense()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createExpense(createExpenseVars);
// Variables can be defined inline as well.
const { data } = await createExpense({ tripId: ..., amount: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createExpense(dataConnect, createExpenseVars);

console.log(data.expense_insert);

// Or, you can use the `Promise` API.
createExpense(createExpenseVars).then((response) => {
  const data = response.data;
  console.log(data.expense_insert);
});
```

### Using `CreateExpense`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createExpenseRef, CreateExpenseVariables } from '@dataconnect/generated';

// The `CreateExpense` mutation requires an argument of type `CreateExpenseVariables`:
const createExpenseVars: CreateExpenseVariables = {
  tripId: ..., 
  amount: ..., 
  description: ..., 
};

// Call the `createExpenseRef()` function to get a reference to the mutation.
const ref = createExpenseRef(createExpenseVars);
// Variables can be defined inline as well.
const ref = createExpenseRef({ tripId: ..., amount: ..., description: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createExpenseRef(dataConnect, createExpenseVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.expense_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.expense_insert);
});
```

## CreateDocument
You can execute the `CreateDocument` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createDocument(vars: CreateDocumentVariables): MutationPromise<CreateDocumentData, CreateDocumentVariables>;

interface CreateDocumentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateDocumentVariables): MutationRef<CreateDocumentData, CreateDocumentVariables>;
}
export const createDocumentRef: CreateDocumentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createDocument(dc: DataConnect, vars: CreateDocumentVariables): MutationPromise<CreateDocumentData, CreateDocumentVariables>;

interface CreateDocumentRef {
  ...
  (dc: DataConnect, vars: CreateDocumentVariables): MutationRef<CreateDocumentData, CreateDocumentVariables>;
}
export const createDocumentRef: CreateDocumentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createDocumentRef:
```typescript
const name = createDocumentRef.operationName;
console.log(name);
```

### Variables
The `CreateDocument` mutation requires an argument of type `CreateDocumentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateDocumentVariables {
  tripId: UUIDString;
  title: string;
  storageUrl: string;
}
```
### Return Type
Recall that executing the `CreateDocument` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateDocumentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateDocumentData {
  document_insert: Document_Key;
}
```
### Using `CreateDocument`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createDocument, CreateDocumentVariables } from '@dataconnect/generated';

// The `CreateDocument` mutation requires an argument of type `CreateDocumentVariables`:
const createDocumentVars: CreateDocumentVariables = {
  tripId: ..., 
  title: ..., 
  storageUrl: ..., 
};

// Call the `createDocument()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createDocument(createDocumentVars);
// Variables can be defined inline as well.
const { data } = await createDocument({ tripId: ..., title: ..., storageUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createDocument(dataConnect, createDocumentVars);

console.log(data.document_insert);

// Or, you can use the `Promise` API.
createDocument(createDocumentVars).then((response) => {
  const data = response.data;
  console.log(data.document_insert);
});
```

### Using `CreateDocument`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createDocumentRef, CreateDocumentVariables } from '@dataconnect/generated';

// The `CreateDocument` mutation requires an argument of type `CreateDocumentVariables`:
const createDocumentVars: CreateDocumentVariables = {
  tripId: ..., 
  title: ..., 
  storageUrl: ..., 
};

// Call the `createDocumentRef()` function to get a reference to the mutation.
const ref = createDocumentRef(createDocumentVars);
// Variables can be defined inline as well.
const ref = createDocumentRef({ tripId: ..., title: ..., storageUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createDocumentRef(dataConnect, createDocumentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.document_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.document_insert);
});
```

## CreateTripMember
You can execute the `CreateTripMember` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTripMember(vars: CreateTripMemberVariables): MutationPromise<CreateTripMemberData, CreateTripMemberVariables>;

interface CreateTripMemberRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTripMemberVariables): MutationRef<CreateTripMemberData, CreateTripMemberVariables>;
}
export const createTripMemberRef: CreateTripMemberRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTripMember(dc: DataConnect, vars: CreateTripMemberVariables): MutationPromise<CreateTripMemberData, CreateTripMemberVariables>;

interface CreateTripMemberRef {
  ...
  (dc: DataConnect, vars: CreateTripMemberVariables): MutationRef<CreateTripMemberData, CreateTripMemberVariables>;
}
export const createTripMemberRef: CreateTripMemberRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTripMemberRef:
```typescript
const name = createTripMemberRef.operationName;
console.log(name);
```

### Variables
The `CreateTripMember` mutation requires an argument of type `CreateTripMemberVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTripMemberVariables {
  tripId: UUIDString;
  role: string;
}
```
### Return Type
Recall that executing the `CreateTripMember` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTripMemberData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTripMemberData {
  tripMember_insert: TripMember_Key;
}
```
### Using `CreateTripMember`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTripMember, CreateTripMemberVariables } from '@dataconnect/generated';

// The `CreateTripMember` mutation requires an argument of type `CreateTripMemberVariables`:
const createTripMemberVars: CreateTripMemberVariables = {
  tripId: ..., 
  role: ..., 
};

// Call the `createTripMember()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTripMember(createTripMemberVars);
// Variables can be defined inline as well.
const { data } = await createTripMember({ tripId: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTripMember(dataConnect, createTripMemberVars);

console.log(data.tripMember_insert);

// Or, you can use the `Promise` API.
createTripMember(createTripMemberVars).then((response) => {
  const data = response.data;
  console.log(data.tripMember_insert);
});
```

### Using `CreateTripMember`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTripMemberRef, CreateTripMemberVariables } from '@dataconnect/generated';

// The `CreateTripMember` mutation requires an argument of type `CreateTripMemberVariables`:
const createTripMemberVars: CreateTripMemberVariables = {
  tripId: ..., 
  role: ..., 
};

// Call the `createTripMemberRef()` function to get a reference to the mutation.
const ref = createTripMemberRef(createTripMemberVars);
// Variables can be defined inline as well.
const ref = createTripMemberRef({ tripId: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTripMemberRef(dataConnect, createTripMemberVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tripMember_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tripMember_insert);
});
```

## UpdateUser
You can execute the `UpdateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserRef:
```typescript
const name = updateUserRef.operationName;
console.log(name);
```

### Variables
The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserVariables {
  displayName: string;
}
```
### Return Type
Recall that executing the `UpdateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUser, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  displayName: ..., 
};

// Call the `updateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUser(updateUserVars);
// Variables can be defined inline as well.
const { data } = await updateUser({ displayName: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUser(dataConnect, updateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUser(updateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserRef, UpdateUserVariables } from '@dataconnect/generated';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  displayName: ..., 
};

// Call the `updateUserRef()` function to get a reference to the mutation.
const ref = updateUserRef(updateUserVars);
// Variables can be defined inline as well.
const ref = updateUserRef({ displayName: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserRef(dataConnect, updateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## UpdateTrip
You can execute the `UpdateTrip` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTrip(vars: UpdateTripVariables): MutationPromise<UpdateTripData, UpdateTripVariables>;

interface UpdateTripRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTripVariables): MutationRef<UpdateTripData, UpdateTripVariables>;
}
export const updateTripRef: UpdateTripRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTrip(dc: DataConnect, vars: UpdateTripVariables): MutationPromise<UpdateTripData, UpdateTripVariables>;

interface UpdateTripRef {
  ...
  (dc: DataConnect, vars: UpdateTripVariables): MutationRef<UpdateTripData, UpdateTripVariables>;
}
export const updateTripRef: UpdateTripRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTripRef:
```typescript
const name = updateTripRef.operationName;
console.log(name);
```

### Variables
The `UpdateTrip` mutation requires an argument of type `UpdateTripVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTripVariables {
  id: UUIDString;
  title: string;
}
```
### Return Type
Recall that executing the `UpdateTrip` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTripData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTripData {
  trip_update?: Trip_Key | null;
}
```
### Using `UpdateTrip`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTrip, UpdateTripVariables } from '@dataconnect/generated';

// The `UpdateTrip` mutation requires an argument of type `UpdateTripVariables`:
const updateTripVars: UpdateTripVariables = {
  id: ..., 
  title: ..., 
};

// Call the `updateTrip()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTrip(updateTripVars);
// Variables can be defined inline as well.
const { data } = await updateTrip({ id: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTrip(dataConnect, updateTripVars);

console.log(data.trip_update);

// Or, you can use the `Promise` API.
updateTrip(updateTripVars).then((response) => {
  const data = response.data;
  console.log(data.trip_update);
});
```

### Using `UpdateTrip`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTripRef, UpdateTripVariables } from '@dataconnect/generated';

// The `UpdateTrip` mutation requires an argument of type `UpdateTripVariables`:
const updateTripVars: UpdateTripVariables = {
  id: ..., 
  title: ..., 
};

// Call the `updateTripRef()` function to get a reference to the mutation.
const ref = updateTripRef(updateTripVars);
// Variables can be defined inline as well.
const ref = updateTripRef({ id: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTripRef(dataConnect, updateTripVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.trip_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.trip_update);
});
```

## UpdateActivity
You can execute the `UpdateActivity` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateActivity(vars: UpdateActivityVariables): MutationPromise<UpdateActivityData, UpdateActivityVariables>;

interface UpdateActivityRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateActivityVariables): MutationRef<UpdateActivityData, UpdateActivityVariables>;
}
export const updateActivityRef: UpdateActivityRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateActivity(dc: DataConnect, vars: UpdateActivityVariables): MutationPromise<UpdateActivityData, UpdateActivityVariables>;

interface UpdateActivityRef {
  ...
  (dc: DataConnect, vars: UpdateActivityVariables): MutationRef<UpdateActivityData, UpdateActivityVariables>;
}
export const updateActivityRef: UpdateActivityRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateActivityRef:
```typescript
const name = updateActivityRef.operationName;
console.log(name);
```

### Variables
The `UpdateActivity` mutation requires an argument of type `UpdateActivityVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateActivityVariables {
  id: UUIDString;
  title: string;
}
```
### Return Type
Recall that executing the `UpdateActivity` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateActivityData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateActivityData {
  activity_update?: Activity_Key | null;
}
```
### Using `UpdateActivity`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateActivity, UpdateActivityVariables } from '@dataconnect/generated';

// The `UpdateActivity` mutation requires an argument of type `UpdateActivityVariables`:
const updateActivityVars: UpdateActivityVariables = {
  id: ..., 
  title: ..., 
};

// Call the `updateActivity()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateActivity(updateActivityVars);
// Variables can be defined inline as well.
const { data } = await updateActivity({ id: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateActivity(dataConnect, updateActivityVars);

console.log(data.activity_update);

// Or, you can use the `Promise` API.
updateActivity(updateActivityVars).then((response) => {
  const data = response.data;
  console.log(data.activity_update);
});
```

### Using `UpdateActivity`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateActivityRef, UpdateActivityVariables } from '@dataconnect/generated';

// The `UpdateActivity` mutation requires an argument of type `UpdateActivityVariables`:
const updateActivityVars: UpdateActivityVariables = {
  id: ..., 
  title: ..., 
};

// Call the `updateActivityRef()` function to get a reference to the mutation.
const ref = updateActivityRef(updateActivityVars);
// Variables can be defined inline as well.
const ref = updateActivityRef({ id: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateActivityRef(dataConnect, updateActivityVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.activity_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.activity_update);
});
```

## UpdateExpense
You can execute the `UpdateExpense` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateExpense(vars: UpdateExpenseVariables): MutationPromise<UpdateExpenseData, UpdateExpenseVariables>;

interface UpdateExpenseRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateExpenseVariables): MutationRef<UpdateExpenseData, UpdateExpenseVariables>;
}
export const updateExpenseRef: UpdateExpenseRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateExpense(dc: DataConnect, vars: UpdateExpenseVariables): MutationPromise<UpdateExpenseData, UpdateExpenseVariables>;

interface UpdateExpenseRef {
  ...
  (dc: DataConnect, vars: UpdateExpenseVariables): MutationRef<UpdateExpenseData, UpdateExpenseVariables>;
}
export const updateExpenseRef: UpdateExpenseRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateExpenseRef:
```typescript
const name = updateExpenseRef.operationName;
console.log(name);
```

### Variables
The `UpdateExpense` mutation requires an argument of type `UpdateExpenseVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateExpenseVariables {
  id: UUIDString;
  amount: number;
}
```
### Return Type
Recall that executing the `UpdateExpense` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateExpenseData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateExpenseData {
  expense_update?: Expense_Key | null;
}
```
### Using `UpdateExpense`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateExpense, UpdateExpenseVariables } from '@dataconnect/generated';

// The `UpdateExpense` mutation requires an argument of type `UpdateExpenseVariables`:
const updateExpenseVars: UpdateExpenseVariables = {
  id: ..., 
  amount: ..., 
};

// Call the `updateExpense()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateExpense(updateExpenseVars);
// Variables can be defined inline as well.
const { data } = await updateExpense({ id: ..., amount: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateExpense(dataConnect, updateExpenseVars);

console.log(data.expense_update);

// Or, you can use the `Promise` API.
updateExpense(updateExpenseVars).then((response) => {
  const data = response.data;
  console.log(data.expense_update);
});
```

### Using `UpdateExpense`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateExpenseRef, UpdateExpenseVariables } from '@dataconnect/generated';

// The `UpdateExpense` mutation requires an argument of type `UpdateExpenseVariables`:
const updateExpenseVars: UpdateExpenseVariables = {
  id: ..., 
  amount: ..., 
};

// Call the `updateExpenseRef()` function to get a reference to the mutation.
const ref = updateExpenseRef(updateExpenseVars);
// Variables can be defined inline as well.
const ref = updateExpenseRef({ id: ..., amount: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateExpenseRef(dataConnect, updateExpenseVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.expense_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.expense_update);
});
```

## UpdateDocument
You can execute the `UpdateDocument` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateDocument(vars: UpdateDocumentVariables): MutationPromise<UpdateDocumentData, UpdateDocumentVariables>;

interface UpdateDocumentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateDocumentVariables): MutationRef<UpdateDocumentData, UpdateDocumentVariables>;
}
export const updateDocumentRef: UpdateDocumentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateDocument(dc: DataConnect, vars: UpdateDocumentVariables): MutationPromise<UpdateDocumentData, UpdateDocumentVariables>;

interface UpdateDocumentRef {
  ...
  (dc: DataConnect, vars: UpdateDocumentVariables): MutationRef<UpdateDocumentData, UpdateDocumentVariables>;
}
export const updateDocumentRef: UpdateDocumentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateDocumentRef:
```typescript
const name = updateDocumentRef.operationName;
console.log(name);
```

### Variables
The `UpdateDocument` mutation requires an argument of type `UpdateDocumentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateDocumentVariables {
  id: UUIDString;
  title: string;
}
```
### Return Type
Recall that executing the `UpdateDocument` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateDocumentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateDocumentData {
  document_update?: Document_Key | null;
}
```
### Using `UpdateDocument`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateDocument, UpdateDocumentVariables } from '@dataconnect/generated';

// The `UpdateDocument` mutation requires an argument of type `UpdateDocumentVariables`:
const updateDocumentVars: UpdateDocumentVariables = {
  id: ..., 
  title: ..., 
};

// Call the `updateDocument()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateDocument(updateDocumentVars);
// Variables can be defined inline as well.
const { data } = await updateDocument({ id: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateDocument(dataConnect, updateDocumentVars);

console.log(data.document_update);

// Or, you can use the `Promise` API.
updateDocument(updateDocumentVars).then((response) => {
  const data = response.data;
  console.log(data.document_update);
});
```

### Using `UpdateDocument`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateDocumentRef, UpdateDocumentVariables } from '@dataconnect/generated';

// The `UpdateDocument` mutation requires an argument of type `UpdateDocumentVariables`:
const updateDocumentVars: UpdateDocumentVariables = {
  id: ..., 
  title: ..., 
};

// Call the `updateDocumentRef()` function to get a reference to the mutation.
const ref = updateDocumentRef(updateDocumentVars);
// Variables can be defined inline as well.
const ref = updateDocumentRef({ id: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateDocumentRef(dataConnect, updateDocumentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.document_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.document_update);
});
```

## UpdateTripMember
You can execute the `UpdateTripMember` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTripMember(vars: UpdateTripMemberVariables): MutationPromise<UpdateTripMemberData, UpdateTripMemberVariables>;

interface UpdateTripMemberRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTripMemberVariables): MutationRef<UpdateTripMemberData, UpdateTripMemberVariables>;
}
export const updateTripMemberRef: UpdateTripMemberRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTripMember(dc: DataConnect, vars: UpdateTripMemberVariables): MutationPromise<UpdateTripMemberData, UpdateTripMemberVariables>;

interface UpdateTripMemberRef {
  ...
  (dc: DataConnect, vars: UpdateTripMemberVariables): MutationRef<UpdateTripMemberData, UpdateTripMemberVariables>;
}
export const updateTripMemberRef: UpdateTripMemberRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTripMemberRef:
```typescript
const name = updateTripMemberRef.operationName;
console.log(name);
```

### Variables
The `UpdateTripMember` mutation requires an argument of type `UpdateTripMemberVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTripMemberVariables {
  tripId: UUIDString;
  role: string;
}
```
### Return Type
Recall that executing the `UpdateTripMember` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTripMemberData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTripMemberData {
  tripMember_update?: TripMember_Key | null;
}
```
### Using `UpdateTripMember`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTripMember, UpdateTripMemberVariables } from '@dataconnect/generated';

// The `UpdateTripMember` mutation requires an argument of type `UpdateTripMemberVariables`:
const updateTripMemberVars: UpdateTripMemberVariables = {
  tripId: ..., 
  role: ..., 
};

// Call the `updateTripMember()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTripMember(updateTripMemberVars);
// Variables can be defined inline as well.
const { data } = await updateTripMember({ tripId: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTripMember(dataConnect, updateTripMemberVars);

console.log(data.tripMember_update);

// Or, you can use the `Promise` API.
updateTripMember(updateTripMemberVars).then((response) => {
  const data = response.data;
  console.log(data.tripMember_update);
});
```

### Using `UpdateTripMember`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTripMemberRef, UpdateTripMemberVariables } from '@dataconnect/generated';

// The `UpdateTripMember` mutation requires an argument of type `UpdateTripMemberVariables`:
const updateTripMemberVars: UpdateTripMemberVariables = {
  tripId: ..., 
  role: ..., 
};

// Call the `updateTripMemberRef()` function to get a reference to the mutation.
const ref = updateTripMemberRef(updateTripMemberVars);
// Variables can be defined inline as well.
const ref = updateTripMemberRef({ tripId: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTripMemberRef(dataConnect, updateTripMemberVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tripMember_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tripMember_update);
});
```

## DeleteUser
You can execute the `DeleteUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteUser(): MutationPromise<DeleteUserData, undefined>;

interface DeleteUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
}
export const deleteUserRef: DeleteUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface DeleteUserRef {
  ...
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
}
export const deleteUserRef: DeleteUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteUserRef:
```typescript
const name = deleteUserRef.operationName;
console.log(name);
```

### Variables
The `DeleteUser` mutation has no variables.
### Return Type
Recall that executing the `DeleteUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteUserData {
  user_delete?: User_Key | null;
}
```
### Using `DeleteUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteUser } from '@dataconnect/generated';


// Call the `deleteUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteUser();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteUser(dataConnect);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
deleteUser().then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

### Using `DeleteUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteUserRef } from '@dataconnect/generated';


// Call the `deleteUserRef()` function to get a reference to the mutation.
const ref = deleteUserRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteUserRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_delete);
});
```

## DeleteTrip
You can execute the `DeleteTrip` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteTrip(vars: DeleteTripVariables): MutationPromise<DeleteTripData, DeleteTripVariables>;

interface DeleteTripRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTripVariables): MutationRef<DeleteTripData, DeleteTripVariables>;
}
export const deleteTripRef: DeleteTripRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteTrip(dc: DataConnect, vars: DeleteTripVariables): MutationPromise<DeleteTripData, DeleteTripVariables>;

interface DeleteTripRef {
  ...
  (dc: DataConnect, vars: DeleteTripVariables): MutationRef<DeleteTripData, DeleteTripVariables>;
}
export const deleteTripRef: DeleteTripRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteTripRef:
```typescript
const name = deleteTripRef.operationName;
console.log(name);
```

### Variables
The `DeleteTrip` mutation requires an argument of type `DeleteTripVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteTripVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteTrip` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteTripData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteTripData {
  trip_delete?: Trip_Key | null;
}
```
### Using `DeleteTrip`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteTrip, DeleteTripVariables } from '@dataconnect/generated';

// The `DeleteTrip` mutation requires an argument of type `DeleteTripVariables`:
const deleteTripVars: DeleteTripVariables = {
  id: ..., 
};

// Call the `deleteTrip()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteTrip(deleteTripVars);
// Variables can be defined inline as well.
const { data } = await deleteTrip({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteTrip(dataConnect, deleteTripVars);

console.log(data.trip_delete);

// Or, you can use the `Promise` API.
deleteTrip(deleteTripVars).then((response) => {
  const data = response.data;
  console.log(data.trip_delete);
});
```

### Using `DeleteTrip`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteTripRef, DeleteTripVariables } from '@dataconnect/generated';

// The `DeleteTrip` mutation requires an argument of type `DeleteTripVariables`:
const deleteTripVars: DeleteTripVariables = {
  id: ..., 
};

// Call the `deleteTripRef()` function to get a reference to the mutation.
const ref = deleteTripRef(deleteTripVars);
// Variables can be defined inline as well.
const ref = deleteTripRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteTripRef(dataConnect, deleteTripVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.trip_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.trip_delete);
});
```

## DeleteActivity
You can execute the `DeleteActivity` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteActivity(vars: DeleteActivityVariables): MutationPromise<DeleteActivityData, DeleteActivityVariables>;

interface DeleteActivityRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteActivityVariables): MutationRef<DeleteActivityData, DeleteActivityVariables>;
}
export const deleteActivityRef: DeleteActivityRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteActivity(dc: DataConnect, vars: DeleteActivityVariables): MutationPromise<DeleteActivityData, DeleteActivityVariables>;

interface DeleteActivityRef {
  ...
  (dc: DataConnect, vars: DeleteActivityVariables): MutationRef<DeleteActivityData, DeleteActivityVariables>;
}
export const deleteActivityRef: DeleteActivityRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteActivityRef:
```typescript
const name = deleteActivityRef.operationName;
console.log(name);
```

### Variables
The `DeleteActivity` mutation requires an argument of type `DeleteActivityVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteActivityVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteActivity` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteActivityData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteActivityData {
  activity_delete?: Activity_Key | null;
}
```
### Using `DeleteActivity`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteActivity, DeleteActivityVariables } from '@dataconnect/generated';

// The `DeleteActivity` mutation requires an argument of type `DeleteActivityVariables`:
const deleteActivityVars: DeleteActivityVariables = {
  id: ..., 
};

// Call the `deleteActivity()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteActivity(deleteActivityVars);
// Variables can be defined inline as well.
const { data } = await deleteActivity({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteActivity(dataConnect, deleteActivityVars);

console.log(data.activity_delete);

// Or, you can use the `Promise` API.
deleteActivity(deleteActivityVars).then((response) => {
  const data = response.data;
  console.log(data.activity_delete);
});
```

### Using `DeleteActivity`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteActivityRef, DeleteActivityVariables } from '@dataconnect/generated';

// The `DeleteActivity` mutation requires an argument of type `DeleteActivityVariables`:
const deleteActivityVars: DeleteActivityVariables = {
  id: ..., 
};

// Call the `deleteActivityRef()` function to get a reference to the mutation.
const ref = deleteActivityRef(deleteActivityVars);
// Variables can be defined inline as well.
const ref = deleteActivityRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteActivityRef(dataConnect, deleteActivityVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.activity_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.activity_delete);
});
```

## DeleteExpense
You can execute the `DeleteExpense` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteExpense(vars: DeleteExpenseVariables): MutationPromise<DeleteExpenseData, DeleteExpenseVariables>;

interface DeleteExpenseRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteExpenseVariables): MutationRef<DeleteExpenseData, DeleteExpenseVariables>;
}
export const deleteExpenseRef: DeleteExpenseRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteExpense(dc: DataConnect, vars: DeleteExpenseVariables): MutationPromise<DeleteExpenseData, DeleteExpenseVariables>;

interface DeleteExpenseRef {
  ...
  (dc: DataConnect, vars: DeleteExpenseVariables): MutationRef<DeleteExpenseData, DeleteExpenseVariables>;
}
export const deleteExpenseRef: DeleteExpenseRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteExpenseRef:
```typescript
const name = deleteExpenseRef.operationName;
console.log(name);
```

### Variables
The `DeleteExpense` mutation requires an argument of type `DeleteExpenseVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteExpenseVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteExpense` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteExpenseData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteExpenseData {
  expense_delete?: Expense_Key | null;
}
```
### Using `DeleteExpense`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteExpense, DeleteExpenseVariables } from '@dataconnect/generated';

// The `DeleteExpense` mutation requires an argument of type `DeleteExpenseVariables`:
const deleteExpenseVars: DeleteExpenseVariables = {
  id: ..., 
};

// Call the `deleteExpense()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteExpense(deleteExpenseVars);
// Variables can be defined inline as well.
const { data } = await deleteExpense({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteExpense(dataConnect, deleteExpenseVars);

console.log(data.expense_delete);

// Or, you can use the `Promise` API.
deleteExpense(deleteExpenseVars).then((response) => {
  const data = response.data;
  console.log(data.expense_delete);
});
```

### Using `DeleteExpense`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteExpenseRef, DeleteExpenseVariables } from '@dataconnect/generated';

// The `DeleteExpense` mutation requires an argument of type `DeleteExpenseVariables`:
const deleteExpenseVars: DeleteExpenseVariables = {
  id: ..., 
};

// Call the `deleteExpenseRef()` function to get a reference to the mutation.
const ref = deleteExpenseRef(deleteExpenseVars);
// Variables can be defined inline as well.
const ref = deleteExpenseRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteExpenseRef(dataConnect, deleteExpenseVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.expense_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.expense_delete);
});
```

## DeleteDocument
You can execute the `DeleteDocument` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteDocument(vars: DeleteDocumentVariables): MutationPromise<DeleteDocumentData, DeleteDocumentVariables>;

interface DeleteDocumentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteDocumentVariables): MutationRef<DeleteDocumentData, DeleteDocumentVariables>;
}
export const deleteDocumentRef: DeleteDocumentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteDocument(dc: DataConnect, vars: DeleteDocumentVariables): MutationPromise<DeleteDocumentData, DeleteDocumentVariables>;

interface DeleteDocumentRef {
  ...
  (dc: DataConnect, vars: DeleteDocumentVariables): MutationRef<DeleteDocumentData, DeleteDocumentVariables>;
}
export const deleteDocumentRef: DeleteDocumentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteDocumentRef:
```typescript
const name = deleteDocumentRef.operationName;
console.log(name);
```

### Variables
The `DeleteDocument` mutation requires an argument of type `DeleteDocumentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteDocumentVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteDocument` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteDocumentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteDocumentData {
  document_delete?: Document_Key | null;
}
```
### Using `DeleteDocument`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteDocument, DeleteDocumentVariables } from '@dataconnect/generated';

// The `DeleteDocument` mutation requires an argument of type `DeleteDocumentVariables`:
const deleteDocumentVars: DeleteDocumentVariables = {
  id: ..., 
};

// Call the `deleteDocument()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteDocument(deleteDocumentVars);
// Variables can be defined inline as well.
const { data } = await deleteDocument({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteDocument(dataConnect, deleteDocumentVars);

console.log(data.document_delete);

// Or, you can use the `Promise` API.
deleteDocument(deleteDocumentVars).then((response) => {
  const data = response.data;
  console.log(data.document_delete);
});
```

### Using `DeleteDocument`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteDocumentRef, DeleteDocumentVariables } from '@dataconnect/generated';

// The `DeleteDocument` mutation requires an argument of type `DeleteDocumentVariables`:
const deleteDocumentVars: DeleteDocumentVariables = {
  id: ..., 
};

// Call the `deleteDocumentRef()` function to get a reference to the mutation.
const ref = deleteDocumentRef(deleteDocumentVars);
// Variables can be defined inline as well.
const ref = deleteDocumentRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteDocumentRef(dataConnect, deleteDocumentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.document_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.document_delete);
});
```

## DeleteTripMember
You can execute the `DeleteTripMember` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteTripMember(vars: DeleteTripMemberVariables): MutationPromise<DeleteTripMemberData, DeleteTripMemberVariables>;

interface DeleteTripMemberRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTripMemberVariables): MutationRef<DeleteTripMemberData, DeleteTripMemberVariables>;
}
export const deleteTripMemberRef: DeleteTripMemberRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteTripMember(dc: DataConnect, vars: DeleteTripMemberVariables): MutationPromise<DeleteTripMemberData, DeleteTripMemberVariables>;

interface DeleteTripMemberRef {
  ...
  (dc: DataConnect, vars: DeleteTripMemberVariables): MutationRef<DeleteTripMemberData, DeleteTripMemberVariables>;
}
export const deleteTripMemberRef: DeleteTripMemberRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteTripMemberRef:
```typescript
const name = deleteTripMemberRef.operationName;
console.log(name);
```

### Variables
The `DeleteTripMember` mutation requires an argument of type `DeleteTripMemberVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteTripMemberVariables {
  tripId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteTripMember` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteTripMemberData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteTripMemberData {
  tripMember_delete?: TripMember_Key | null;
}
```
### Using `DeleteTripMember`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteTripMember, DeleteTripMemberVariables } from '@dataconnect/generated';

// The `DeleteTripMember` mutation requires an argument of type `DeleteTripMemberVariables`:
const deleteTripMemberVars: DeleteTripMemberVariables = {
  tripId: ..., 
};

// Call the `deleteTripMember()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteTripMember(deleteTripMemberVars);
// Variables can be defined inline as well.
const { data } = await deleteTripMember({ tripId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteTripMember(dataConnect, deleteTripMemberVars);

console.log(data.tripMember_delete);

// Or, you can use the `Promise` API.
deleteTripMember(deleteTripMemberVars).then((response) => {
  const data = response.data;
  console.log(data.tripMember_delete);
});
```

### Using `DeleteTripMember`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteTripMemberRef, DeleteTripMemberVariables } from '@dataconnect/generated';

// The `DeleteTripMember` mutation requires an argument of type `DeleteTripMemberVariables`:
const deleteTripMemberVars: DeleteTripMemberVariables = {
  tripId: ..., 
};

// Call the `deleteTripMemberRef()` function to get a reference to the mutation.
const ref = deleteTripMemberRef(deleteTripMemberVars);
// Variables can be defined inline as well.
const ref = deleteTripMemberRef({ tripId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteTripMemberRef(dataConnect, deleteTripMemberVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.tripMember_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.tripMember_delete);
});
```

