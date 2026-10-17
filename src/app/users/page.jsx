"use client";

import { useEffect, useState } from "react";

export default function HomeUser() {
  const [users, setUsers] = useState([]);

  const API_URL = "http://localhost:8095/users";

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        console.log("Respuesta del backend:", data);
        setUsers(data);
      })
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Título */}
      <div className="mx-auto max-w-6xl mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          Lista de usuarios
        </h1>

        <p className="mt-1 text-gray-500">
          Usuarios registrados en el sistema
        </p>
      </div>

      {/* Tabla */}
      <div className="mx-auto max-w-6xl overflow-hidden rounded-xl bg-white shadow-lg">

        <div className="overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="px-6 py-4 text-sm font-semibold">
                  ID
                </th>

                <th className="px-6 py-4 text-sm font-semibold">
                  Username
                </th>

                <th className="px-6 py-4 text-sm font-semibold">
                  Password
                </th>

                <th className="px-6 py-4 text-sm font-semibold">
                  Phone
                </th>

                <th className="px-6 py-4 text-sm font-semibold">
                  Email
                </th>

                <th className="px-6 py-4 text-sm font-semibold">
                  Date Age
                </th>

                <th className="px-6 py-4 text-sm font-semibold">
                  Role
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">

              {users.map((user) => (
                <tr
                  key={user.id}
                  className="transition hover:bg-gray-50"
                >

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {user.id}
                  </td>

                  <td className="px-6 py-4 font-medium text-gray-800">
                    {user.username}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-500">
                    {user.password}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {user.phone}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {user.email}
                  </td>

                  <td className="px-6 py-4 text-sm text-gray-600">
                    {user.date_age}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                      {user.role}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}