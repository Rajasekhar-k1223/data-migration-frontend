import React from 'react'
import Header from '../Header';
import Dashboard from '../Dashboard';
import JobStatus from '../JobStatus';
import WebSocketHandler from '../WebSocketHandler';

const JobsPage =()=> {
    return (
        <>
            <Header />
      <div>JobsPage</div>
        <Dashboard />
      <JobStatus />
       <WebSocketHandler />
      </>
      
      
  )
}


export default JobsPage;