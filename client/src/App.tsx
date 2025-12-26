import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import PostList from "./pages/PostList";
import Detail from "./pages/Detail";
import Write from "./pages/Write";
import ProtectedRoute from "./components/ProtectedRoute";
import { useEffect } from "react";
import { useAppDispatch } from "./app/hooks";
import { fetchMe } from "./features/auth/authThunks";

const App = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchMe());
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home />
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/posts" element={<PostList />} />
        <Route path="/write" element={<Write />} />
        <Route path="/posts/:id" element={<Detail />} />
      </Route>
    </Routes>
  );
};

export default App;
