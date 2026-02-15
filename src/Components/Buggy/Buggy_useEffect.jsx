import React, { useEffect } from 'react'

function Buggy_useEffect() {

    
  useEffect(() => {
    const interval = setInterval(() => {
      console.log("Polling notifications...");
    }, 1000);
  }, []);
  return
}

export default Buggy_useEffect