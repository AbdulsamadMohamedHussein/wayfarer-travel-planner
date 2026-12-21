import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Activity_Key {
  id: UUIDString;
  __typename?: 'Activity_Key';
}

export interface CreateActivityData {
  activity_insert: Activity_Key;
}

export interface CreateActivityVariables {
  tripId: UUIDString;
  title: string;
  startTime: TimestampString;
}

export interface CreateDocumentData {
  document_insert: Document_Key;
}

export interface CreateDocumentVariables {
  tripId: UUIDString;
  title: string;
  storageUrl: string;
}

export interface CreateExpenseData {
  expense_insert: Expense_Key;
}

export interface CreateExpenseVariables {
  tripId: UUIDString;
  amount: number;
  description: string;
}

export interface CreateTripData {
  trip_insert: Trip_Key;
}

export interface CreateTripMemberData {
  tripMember_insert: TripMember_Key;
}

export interface CreateTripMemberVariables {
  tripId: UUIDString;
  role: string;
}

export interface CreateUserDataData {
  user_insert: User_Key;
}

export interface DeleteActivityData {
  activity_delete?: Activity_Key | null;
}

export interface DeleteActivityVariables {
  id: UUIDString;
}

export interface DeleteDocumentData {
  document_delete?: Document_Key | null;
}

export interface DeleteDocumentVariables {
  id: UUIDString;
}

export interface DeleteExpenseData {
  expense_delete?: Expense_Key | null;
}

export interface DeleteExpenseVariables {
  id: UUIDString;
}

export interface DeleteTripData {
  trip_delete?: Trip_Key | null;
}

export interface DeleteTripMemberData {
  tripMember_delete?: TripMember_Key | null;
}

export interface DeleteTripMemberVariables {
  tripId: UUIDString;
}

export interface DeleteTripVariables {
  id: UUIDString;
}

export interface DeleteUserData {
  user_delete?: User_Key | null;
}

export interface Document_Key {
  id: UUIDString;
  __typename?: 'Document_Key';
}

export interface Expense_Key {
  id: UUIDString;
  __typename?: 'Expense_Key';
}

export interface GetMyUserData {
  user?: {
    displayName: string;
    email: string;
  };
}

export interface GetTripData {
  trip?: {
    title: string;
    destination?: string | null;
  };
}

export interface GetTripVariables {
  id: UUIDString;
}

export interface ListActivitiesData {
  activities: ({
    title: string;
    startTime: TimestampString;
  })[];
}

export interface ListActivitiesVariables {
  tripId: UUIDString;
}

export interface ListDocumentsData {
  documents: ({
    title: string;
    storageUrl: string;
  })[];
}

export interface ListDocumentsVariables {
  tripId: UUIDString;
}

export interface ListExpensesData {
  expenses: ({
    amount: number;
    description: string;
  })[];
}

export interface ListExpensesVariables {
  tripId: UUIDString;
}

export interface ListTripMembersData {
  tripMembers: ({
    user: {
      displayName: string;
    };
    role: string;
  })[];
}

export interface ListTripMembersVariables {
  tripId: UUIDString;
}

export interface ListTripsData {
  trips: ({
    title: string;
    destination?: string | null;
  })[];
}

export interface TripMember_Key {
  tripId: UUIDString;
  userId: UUIDString;
  __typename?: 'TripMember_Key';
}

export interface Trip_Key {
  id: UUIDString;
  __typename?: 'Trip_Key';
}

export interface UpdateActivityData {
  activity_update?: Activity_Key | null;
}

export interface UpdateActivityVariables {
  id: UUIDString;
  title: string;
}

export interface UpdateDocumentData {
  document_update?: Document_Key | null;
}

export interface UpdateDocumentVariables {
  id: UUIDString;
  title: string;
}

export interface UpdateExpenseData {
  expense_update?: Expense_Key | null;
}

export interface UpdateExpenseVariables {
  id: UUIDString;
  amount: number;
}

export interface UpdateTripData {
  trip_update?: Trip_Key | null;
}

export interface UpdateTripMemberData {
  tripMember_update?: TripMember_Key | null;
}

export interface UpdateTripMemberVariables {
  tripId: UUIDString;
  role: string;
}

export interface UpdateTripVariables {
  id: UUIDString;
  title: string;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpdateUserVariables {
  displayName: string;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateUserDataRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateUserDataData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateUserDataData, undefined>;
  operationName: string;
}
export const createUserDataRef: CreateUserDataRef;

export function createUserData(): MutationPromise<CreateUserDataData, undefined>;
export function createUserData(dc: DataConnect): MutationPromise<CreateUserDataData, undefined>;

interface CreateTripRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateTripData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateTripData, undefined>;
  operationName: string;
}
export const createTripRef: CreateTripRef;

export function createTrip(): MutationPromise<CreateTripData, undefined>;
export function createTrip(dc: DataConnect): MutationPromise<CreateTripData, undefined>;

interface CreateActivityRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateActivityVariables): MutationRef<CreateActivityData, CreateActivityVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateActivityVariables): MutationRef<CreateActivityData, CreateActivityVariables>;
  operationName: string;
}
export const createActivityRef: CreateActivityRef;

export function createActivity(vars: CreateActivityVariables): MutationPromise<CreateActivityData, CreateActivityVariables>;
export function createActivity(dc: DataConnect, vars: CreateActivityVariables): MutationPromise<CreateActivityData, CreateActivityVariables>;

interface CreateExpenseRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateExpenseVariables): MutationRef<CreateExpenseData, CreateExpenseVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateExpenseVariables): MutationRef<CreateExpenseData, CreateExpenseVariables>;
  operationName: string;
}
export const createExpenseRef: CreateExpenseRef;

export function createExpense(vars: CreateExpenseVariables): MutationPromise<CreateExpenseData, CreateExpenseVariables>;
export function createExpense(dc: DataConnect, vars: CreateExpenseVariables): MutationPromise<CreateExpenseData, CreateExpenseVariables>;

interface CreateDocumentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateDocumentVariables): MutationRef<CreateDocumentData, CreateDocumentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateDocumentVariables): MutationRef<CreateDocumentData, CreateDocumentVariables>;
  operationName: string;
}
export const createDocumentRef: CreateDocumentRef;

export function createDocument(vars: CreateDocumentVariables): MutationPromise<CreateDocumentData, CreateDocumentVariables>;
export function createDocument(dc: DataConnect, vars: CreateDocumentVariables): MutationPromise<CreateDocumentData, CreateDocumentVariables>;

interface CreateTripMemberRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTripMemberVariables): MutationRef<CreateTripMemberData, CreateTripMemberVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTripMemberVariables): MutationRef<CreateTripMemberData, CreateTripMemberVariables>;
  operationName: string;
}
export const createTripMemberRef: CreateTripMemberRef;

export function createTripMember(vars: CreateTripMemberVariables): MutationPromise<CreateTripMemberData, CreateTripMemberVariables>;
export function createTripMember(dc: DataConnect, vars: CreateTripMemberVariables): MutationPromise<CreateTripMemberData, CreateTripMemberVariables>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;
export function updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateTripRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTripVariables): MutationRef<UpdateTripData, UpdateTripVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTripVariables): MutationRef<UpdateTripData, UpdateTripVariables>;
  operationName: string;
}
export const updateTripRef: UpdateTripRef;

export function updateTrip(vars: UpdateTripVariables): MutationPromise<UpdateTripData, UpdateTripVariables>;
export function updateTrip(dc: DataConnect, vars: UpdateTripVariables): MutationPromise<UpdateTripData, UpdateTripVariables>;

interface UpdateActivityRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateActivityVariables): MutationRef<UpdateActivityData, UpdateActivityVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateActivityVariables): MutationRef<UpdateActivityData, UpdateActivityVariables>;
  operationName: string;
}
export const updateActivityRef: UpdateActivityRef;

export function updateActivity(vars: UpdateActivityVariables): MutationPromise<UpdateActivityData, UpdateActivityVariables>;
export function updateActivity(dc: DataConnect, vars: UpdateActivityVariables): MutationPromise<UpdateActivityData, UpdateActivityVariables>;

interface UpdateExpenseRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateExpenseVariables): MutationRef<UpdateExpenseData, UpdateExpenseVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateExpenseVariables): MutationRef<UpdateExpenseData, UpdateExpenseVariables>;
  operationName: string;
}
export const updateExpenseRef: UpdateExpenseRef;

export function updateExpense(vars: UpdateExpenseVariables): MutationPromise<UpdateExpenseData, UpdateExpenseVariables>;
export function updateExpense(dc: DataConnect, vars: UpdateExpenseVariables): MutationPromise<UpdateExpenseData, UpdateExpenseVariables>;

interface UpdateDocumentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateDocumentVariables): MutationRef<UpdateDocumentData, UpdateDocumentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateDocumentVariables): MutationRef<UpdateDocumentData, UpdateDocumentVariables>;
  operationName: string;
}
export const updateDocumentRef: UpdateDocumentRef;

export function updateDocument(vars: UpdateDocumentVariables): MutationPromise<UpdateDocumentData, UpdateDocumentVariables>;
export function updateDocument(dc: DataConnect, vars: UpdateDocumentVariables): MutationPromise<UpdateDocumentData, UpdateDocumentVariables>;

interface UpdateTripMemberRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTripMemberVariables): MutationRef<UpdateTripMemberData, UpdateTripMemberVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTripMemberVariables): MutationRef<UpdateTripMemberData, UpdateTripMemberVariables>;
  operationName: string;
}
export const updateTripMemberRef: UpdateTripMemberRef;

export function updateTripMember(vars: UpdateTripMemberVariables): MutationPromise<UpdateTripMemberData, UpdateTripMemberVariables>;
export function updateTripMember(dc: DataConnect, vars: UpdateTripMemberVariables): MutationPromise<UpdateTripMemberData, UpdateTripMemberVariables>;

interface DeleteUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
  operationName: string;
}
export const deleteUserRef: DeleteUserRef;

export function deleteUser(): MutationPromise<DeleteUserData, undefined>;
export function deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface DeleteTripRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTripVariables): MutationRef<DeleteTripData, DeleteTripVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTripVariables): MutationRef<DeleteTripData, DeleteTripVariables>;
  operationName: string;
}
export const deleteTripRef: DeleteTripRef;

export function deleteTrip(vars: DeleteTripVariables): MutationPromise<DeleteTripData, DeleteTripVariables>;
export function deleteTrip(dc: DataConnect, vars: DeleteTripVariables): MutationPromise<DeleteTripData, DeleteTripVariables>;

interface DeleteActivityRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteActivityVariables): MutationRef<DeleteActivityData, DeleteActivityVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteActivityVariables): MutationRef<DeleteActivityData, DeleteActivityVariables>;
  operationName: string;
}
export const deleteActivityRef: DeleteActivityRef;

export function deleteActivity(vars: DeleteActivityVariables): MutationPromise<DeleteActivityData, DeleteActivityVariables>;
export function deleteActivity(dc: DataConnect, vars: DeleteActivityVariables): MutationPromise<DeleteActivityData, DeleteActivityVariables>;

interface DeleteExpenseRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteExpenseVariables): MutationRef<DeleteExpenseData, DeleteExpenseVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteExpenseVariables): MutationRef<DeleteExpenseData, DeleteExpenseVariables>;
  operationName: string;
}
export const deleteExpenseRef: DeleteExpenseRef;

export function deleteExpense(vars: DeleteExpenseVariables): MutationPromise<DeleteExpenseData, DeleteExpenseVariables>;
export function deleteExpense(dc: DataConnect, vars: DeleteExpenseVariables): MutationPromise<DeleteExpenseData, DeleteExpenseVariables>;

interface DeleteDocumentRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteDocumentVariables): MutationRef<DeleteDocumentData, DeleteDocumentVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteDocumentVariables): MutationRef<DeleteDocumentData, DeleteDocumentVariables>;
  operationName: string;
}
export const deleteDocumentRef: DeleteDocumentRef;

export function deleteDocument(vars: DeleteDocumentVariables): MutationPromise<DeleteDocumentData, DeleteDocumentVariables>;
export function deleteDocument(dc: DataConnect, vars: DeleteDocumentVariables): MutationPromise<DeleteDocumentData, DeleteDocumentVariables>;

interface DeleteTripMemberRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTripMemberVariables): MutationRef<DeleteTripMemberData, DeleteTripMemberVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTripMemberVariables): MutationRef<DeleteTripMemberData, DeleteTripMemberVariables>;
  operationName: string;
}
export const deleteTripMemberRef: DeleteTripMemberRef;

export function deleteTripMember(vars: DeleteTripMemberVariables): MutationPromise<DeleteTripMemberData, DeleteTripMemberVariables>;
export function deleteTripMember(dc: DataConnect, vars: DeleteTripMemberVariables): MutationPromise<DeleteTripMemberData, DeleteTripMemberVariables>;

interface GetMyUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMyUserData, undefined>;
  operationName: string;
}
export const getMyUserRef: GetMyUserRef;

export function getMyUser(options?: ExecuteQueryOptions): QueryPromise<GetMyUserData, undefined>;
export function getMyUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetMyUserData, undefined>;

interface GetTripRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTripVariables): QueryRef<GetTripData, GetTripVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetTripVariables): QueryRef<GetTripData, GetTripVariables>;
  operationName: string;
}
export const getTripRef: GetTripRef;

export function getTrip(vars: GetTripVariables, options?: ExecuteQueryOptions): QueryPromise<GetTripData, GetTripVariables>;
export function getTrip(dc: DataConnect, vars: GetTripVariables, options?: ExecuteQueryOptions): QueryPromise<GetTripData, GetTripVariables>;

interface ListTripsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListTripsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListTripsData, undefined>;
  operationName: string;
}
export const listTripsRef: ListTripsRef;

export function listTrips(options?: ExecuteQueryOptions): QueryPromise<ListTripsData, undefined>;
export function listTrips(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListTripsData, undefined>;

interface ListActivitiesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListActivitiesVariables): QueryRef<ListActivitiesData, ListActivitiesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListActivitiesVariables): QueryRef<ListActivitiesData, ListActivitiesVariables>;
  operationName: string;
}
export const listActivitiesRef: ListActivitiesRef;

export function listActivities(vars: ListActivitiesVariables, options?: ExecuteQueryOptions): QueryPromise<ListActivitiesData, ListActivitiesVariables>;
export function listActivities(dc: DataConnect, vars: ListActivitiesVariables, options?: ExecuteQueryOptions): QueryPromise<ListActivitiesData, ListActivitiesVariables>;

interface ListExpensesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListExpensesVariables): QueryRef<ListExpensesData, ListExpensesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListExpensesVariables): QueryRef<ListExpensesData, ListExpensesVariables>;
  operationName: string;
}
export const listExpensesRef: ListExpensesRef;

export function listExpenses(vars: ListExpensesVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesData, ListExpensesVariables>;
export function listExpenses(dc: DataConnect, vars: ListExpensesVariables, options?: ExecuteQueryOptions): QueryPromise<ListExpensesData, ListExpensesVariables>;

interface ListDocumentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListDocumentsVariables): QueryRef<ListDocumentsData, ListDocumentsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListDocumentsVariables): QueryRef<ListDocumentsData, ListDocumentsVariables>;
  operationName: string;
}
export const listDocumentsRef: ListDocumentsRef;

export function listDocuments(vars: ListDocumentsVariables, options?: ExecuteQueryOptions): QueryPromise<ListDocumentsData, ListDocumentsVariables>;
export function listDocuments(dc: DataConnect, vars: ListDocumentsVariables, options?: ExecuteQueryOptions): QueryPromise<ListDocumentsData, ListDocumentsVariables>;

interface ListTripMembersRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTripMembersVariables): QueryRef<ListTripMembersData, ListTripMembersVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListTripMembersVariables): QueryRef<ListTripMembersData, ListTripMembersVariables>;
  operationName: string;
}
export const listTripMembersRef: ListTripMembersRef;

export function listTripMembers(vars: ListTripMembersVariables, options?: ExecuteQueryOptions): QueryPromise<ListTripMembersData, ListTripMembersVariables>;
export function listTripMembers(dc: DataConnect, vars: ListTripMembersVariables, options?: ExecuteQueryOptions): QueryPromise<ListTripMembersData, ListTripMembersVariables>;

