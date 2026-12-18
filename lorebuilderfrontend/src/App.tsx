import './App.css'
import './index.css'

// import Header from './components/Header';
import {HashRouter as Router, Routes, Route} from 'react-router';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Login } from './Views/Navigation/Login.tsx'
import { Home } from './Views/Navigation/Home/Home.tsx'
import { Characters } from './Views/Navigation/Characters.tsx'
import { Layout } from './Views/Recurring/Layout.tsx'

// Pages
import CharacterOrigin  from './Views/Creation/CharacterOrigin.tsx'
import CharacterOriginPast from './Views/Creation/CharacterOriginPast.tsx'
import CharacterOriginFeatures from './Views/Creation/CharacterOriginFeatures.tsx'
import CharacterPersonalAttributes from './Views/Creation/CharacterPersonalAttributes.tsx'

const client = new QueryClient();

function App() {
  return (
    <>
    <QueryClientProvider client={client}>
      <Router>
        <Layout>
          <Routes>
            <Route path='/'  element={<Home />}  />
            <Route path='/login' element={<Login />} />
            <Route path='/characters' element={<Characters />} />
            <Route path='/characters/creation/origins' element={<CharacterOrigin />} />
            <Route path='/characters/creation/origins/past' element={<CharacterOriginPast />} />
            <Route path='/characters/creation/origins/features' element={<CharacterOriginFeatures />} />
            <Route path='/characters/creation/personal-attributes' element={<CharacterPersonalAttributes />} />
            <Route path='/characters/creation/personal-attributes-images' element={<Characters />} />
            <Route path='/characters/creation/present-goals' element={<Characters />} />
            <Route path='/characters/creation/present-goals-images' element={<Characters />} />
          </Routes>
        </Layout>
      </Router>
    </QueryClientProvider>
    </>
  )
}

export default App;
