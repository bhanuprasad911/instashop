import React, { createContext, useState, useContext } from 'react';
import ammuluProfile from '../assets/Ammu_profile.jpg';
import poojaProfile from "../assets/pooja_image.jpg";
import bhanuProfile from '../assets/bhanu_profile.jpg';
import manishaPorfile from '../assets/manisha_profile.jpg'
import narendraProfile from '../assets/narendra_profile.jpg'
import naniprofile from '../assets/nani_profile.jpg'

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(false)
  

  const login = (userData) => {
    setError(false)
    if (userData === "bhanu") {
      setUser({ username: "bhanu._.911", profile: bhanuProfile });
    } else if (userData === "ammu") {
      setUser({ username: "ammuusrii02_gunde", profile: ammuluProfile });
    } else if (userData === "pooja") {
      setUser({ username: "munni_79787", profile: poojaProfile });
    }  else if (userData === "manu") {
      setUser({ username: "kadari._.manu", profile: manishaPorfile});
    }  else if (userData === "narendra") {
      setUser({ username: "mr.innocent.__555", profile: narendraProfile });
    }  else if (userData === "nani") {
      setUser({ username: "under_bellyexhaust_45", profile: naniprofile });
    }
    else{
      setError(true)
    }
    
  };

  const logout = () => {
    setUser(null);
    console.log(user)
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, error }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);