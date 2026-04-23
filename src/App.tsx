import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import JsonFormatter from './tools/json-formatter/JsonFormatter'
import JsonViewer from './tools/json-viewer/JsonViewer'
import Timestamp from './tools/timestamp/Timestamp'
import PasswordGen from './tools/password-gen/PasswordGen'
import Base64 from './tools/base64/Base64'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/json-formatter" replace />} />
          <Route path="json-formatter" element={<JsonFormatter />} />
          <Route path="json-viewer" element={<JsonViewer />} />
          <Route path="timestamp" element={<Timestamp />} />
          <Route path="password-gen" element={<PasswordGen />} />
          <Route path="base64" element={<Base64 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
