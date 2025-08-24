import React, { useState,useEffect } from "react";
import { useMutation, useLazyQuery, gql } from "@apollo/client";
import Header from "./Header";
import axios from "axios";
const CONNECT_DATABASES = gql`
  mutation ConnectDatabases($source: String!, $destination: String!) {
    connectDatabases(source: $source, destination: $destination)
  }
`;

const START_MIGRATION = gql`
  mutation StartMigration {
    startMigration
  }
`;

const GET_MIGRATION_STATUS = gql`
  query GetMigrationStatus {
    getMigrationStatus {
      status
      progress
      message
    }
  }
`;

const DatabaseMigration = () => {
  const [sourceType, setSourceType] = useState("");
  const [destinationType, setDestinationType] = useState("");
  const [sourceDb, setSourceDb] = useState("");
  const [destDb, setDestDb] = useState("");
  const [SourceServerName, setSourceServerName] = useState("");
  const [DestServerName, setDestServerName] = useState("");
  const [SourceUserName, setSourceUserName] = useState("");
  const [DestUserName, setDestUserName] = useState("");
  const [SourcePassword, setSourcePassword] = useState("");
  const [DestPassword, setDestPassword] = useState("");
  const [SourcePort, setSourcePort] = useState("");
  const [DestPort, setDestPort] = useState("");
  const [destinationDb, setDestinationDb] = useState("");
  const [databaseName, setDatabaseName] = useState("");
  const [connectionStatus, setConnectionStatus] = useState("Not Connected");
  const [migrationStatus, setMigrationStatus] = useState({ status: "Not started", progress: 0, message: "" });
  const [connectionString, setConnectionString] = useState("");
  const [SourceresponseData, setSourceresponseData] = useState(false);
  const [destiresponseData, setDestiresponseData] = useState(false);

  const databaseOptions = ["MSSQL", "PostgreSQL", "MongoDB", "MySQL"];

  const generateConnectionString = (type,server,port, dbName, user, pass) => {
    if (!type || !server || !port || !dbName || !user || !pass) return "";
    const templates = {
      MSSQL: `Server=${server};Database=${dbName};User Id=${user};Password=${pass};`,
      PostgreSQL: `postgres://${user}:${pass}@${server}:${port}/${dbName}`,
      MongoDB: `mongodb://${user}:${pass}@${server}:${port}/${dbName}`,
      MySQL: `mysql+pymysql://${user}:${pass}@${server}:${port}/${dbName}`,
    };
    return templates[type] || "";
  };
   useEffect(() => {
    const newConnectionString = generateConnectionString(
      sourceType,
      SourceServerName,
      SourcePort,
      sourceDb,
      SourceUserName,
      SourcePassword
    );
    setConnectionString(newConnectionString);

    // if (newConnectionString) {
    //   test_connect(newConnectionString);
    // }
  }, [sourceType, SourceServerName, SourcePort, sourceDb, SourceUserName, SourcePassword]);

  const test_connect = async (type) => {
  console.log(type);

  const isSource = type === 'Source';
  const dbConfig = isSource 
    ? { type: sourceType, server: SourceServerName, port: SourcePort, db: sourceDb, user: SourceUserName, pass: SourcePassword }
    : { type: destinationType, server: DestServerName, port: DestPort, db: destDb, user: DestUserName, pass: DestPassword };

  try {
    const { data } = await axios.post(
      "http://192.168.1.11:9098/api/db-test",
      { db_uri: generateConnectionString(dbConfig.type, dbConfig.server, dbConfig.port, dbConfig.db, dbConfig.user, dbConfig.pass) },
      { headers: { "Content-Type": "application/json" }, maxBodyLength: Infinity }
    );

    isSource ? setSourceresponseData(data) : setDestiresponseData(data);
  } catch (error) {
    console.error("Error:", error);
  }
};
  const [connectDatabases] = useMutation(CONNECT_DATABASES, {
    onCompleted: (data) => {
      setConnectionStatus(data.connectDatabases);
    },
  });

  const [startMigration] = useMutation(START_MIGRATION, {
    onCompleted: () => {
      getMigrationStatus();
    },
  });

  const [getMigrationStatus] = useLazyQuery(GET_MIGRATION_STATUS, {
    fetchPolicy: "network-only",
    onCompleted: (data) => setMigrationStatus(data.getMigrationStatus),
  });


  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
     <Header />

      {/* Main Content */}
      <div className="flex items-center justify-center px-4 py-10">
        <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Database Migration</h2>

          {/* Database Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {["Source", "Destination"].map((label, index) => {
              const isSource = label === "Source";
              return (
                <div key={label} className="bg-gray-100 p-6 rounded-lg shadow-md">
                  <h3 className="text-lg font-semibold mb-4 text-gray-700">{label} Database</h3>

                  {/* Select Database Type */}
                  <select
                    className="w-full p-3 border rounded mb-3 bg-white"
                    value={isSource ? sourceType : destinationType}
                    onChange={(e) => {
                      if (isSource) {
                        setSourceType(e.target.value);
                        setDestinationType((prev) => (prev === e.target.value ? "" : prev));
                      } else {
                        setDestinationType(e.target.value);
                      }
                    }}
                  >
                    <option value="">Select Database Type</option>
                    {databaseOptions
                      .filter((option) => option !== (isSource ? destinationType : sourceType))
                      .map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                  </select>

                  {/* Database Input Fields */}

                  <input type="text" className="w-full p-3 border rounded mb-3" placeholder="Server Name" value={label === 'Source' ? SourceServerName:DestServerName}
                    onChange={(e) => label === 'Source'? setSourceServerName(e.target.value):setDestServerName(e.target.value)}/>
                  <input type="text" className="w-full p-3 border rounded mb-3" placeholder="Username" value={label === 'Source' ? SourceUserName:DestUserName}
                    onChange={(e) => label === 'Source'? setSourceUserName(e.target.value):setDestUserName(e.target.value)}/>
                  <input type="password" className="w-full p-3 border rounded mb-3" placeholder="Password" value={label === 'Source' ? SourcePassword:DestPassword}
                    onChange={(e) => label === 'Source'? setSourcePassword(e.target.value):setDestPassword(e.target.value)}/>
                  <input type="text" className="w-full p-3 border rounded mb-3" placeholder="Port" value={label === 'Source' ? SourcePort:DestPort}
                    onChange={(e) => label === 'Source'? setSourcePort(e.target.value):setDestPort(e.target.value)}/>
                  <input
                    type="text"
                    className="w-full p-3 border rounded mb-3"
                    placeholder="Database Name"
                    value={label === 'Source' ? sourceDb:destDb}
                    onChange={(e) =>label === 'Source'? setSourceDb(e.target.value):setDestDb(e.target.value)}
                  />

                  {/* Connection String - Auto-filled */}
                  <input
                    type="text"
                    className="w-full p-3 border rounded mb-3 bg-gray-200"
                    placeholder="Connection String"
                    readOnly
                    value={generateConnectionString(
                      isSource ? sourceType : destinationType,
                      label === 'Source' ? SourceServerName : DestServerName,
                      label === 'Source' ? SourcePort:DestPort,
                      label === 'Source' ? sourceDb:destDb,
                      label === 'Source' ? SourceUserName:DestUserName,
                      label === 'Source' ? SourcePassword:DestPassword
                    )}
                  />

                  {/* Connection Status */}
              
                 <div className="flex items-center mt-2">
                    <span className="mr-2 text-gray-600 cursor-pointer" onClick={() => test_connect(label)}>Test Connection</span>
                    {label === "Source" ?
                      <span className={SourceresponseData.success ? "text-green-500" : "text-red-500"}>
                        {SourceresponseData.success ? "✔" : "✖"}
                      </span> :
                  <span className={destiresponseData.success ? "text-green-500" : "text-red-500"}>
                    {destiresponseData.success ? "✔" : "✖"}
                      </span>
                     }
                </div>
                </div>
              );
            })}
          </div>

          {/* Buttons */}
          <button
            className="w-full mt-6 bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition duration-200"
            onClick={() => connectDatabases({ variables: { source: sourceDb, destination: destinationDb } })}
          >
            Connect Databases
          </button>
          <p className="text-center mt-2 text-gray-700">Connection Status: {connectionStatus}</p>

          {connectionStatus === "Connected" && (
            <>
              <button
                className="w-full mt-4 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition duration-200"
                onClick={() => startMigration()}
              >
                Start Data Transfer
              </button>
              <p className="text-center mt-2 text-gray-700">Migration Status: {migrationStatus.status}</p>
              <p className="text-center text-gray-700">Progress: {migrationStatus.progress}%</p>
              <p className="text-center text-sm text-gray-500">{migrationStatus.message}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default DatabaseMigration;
