import { Client, Query, TablesDB } from "appwrite";
import {client}  from "./index";

const tablesDB = new TablesDB(client);

const promise = tablesDB.listRows({
    databaseId: "recipes",
    tableId: "recipe",
    queries: [
        Query.equal('title', 'libero')
    ]
});

promise.then(function (response) {
    console.log(response);
}, function (error) {
    console.log(error);
});
