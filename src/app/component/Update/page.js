"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function Update() {
  const [data, setData] = useState([]);
  const [edit, setEdit] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  // get function
  useEffect(() => {
    const getting = async () => {
      try {
        setLoading(true);
        setErr(null);

        const res = await fetch("/api/user");
        const result = await res.json();
        setData(result.data);
      } catch (err) {
        console.log("error is there somehow");
      } finally {
        setLoading(false);
      }
    };
    getting();
  }, []);

  // update
  const update = async () => {
    try {
      setLoading(true);
      setErr(null);

      const response = await fetch(`/api/user/${edit._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: edit.name,
          age: Number(edit.age),
        }),
      });

      const res = await response.json();

      setData((prev) =>
        prev.map((item) =>
          item._id === edit._id ? res.data : item
        )
      );

      toast.success("user updated")

      setEdit(null);
    } catch (err) {
      console.log("err", err);
      toast.error("something went wrong")
    } finally {
      setLoading(false);
    }
  };

  //delete

  const remove=async(id)=>{
    try{
        setLoading(true)
        setErr(null);

        const res=await fetch(`/api/user/${id}`,{
            method:"DELETE"
        })

        setData((prev)=>prev.filter((item)=> item._id !==id))
        toast.success("user deleted successfully")
    }catch(err){
        console.log("delete",err)
    }finally{
        setLoading(false)
    }
  }

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-cyan-400">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="max-w-md w-full p-8 rounded-2xl bg-gray-900 border border-cyan-500 shadow-[0_0_25px_#06b6d4]">
        <h1 className="text-2xl font-bold text-center mb-6 text-cyan-400">
          Update Users
        </h1>

        <div className="space-y-4">
          {data.map((item) => (
            <div
              key={item._id}
              className="p-4 rounded-lg bg-gray-800 border border-cyan-400 shadow-[0_0_12px_#06b6d4] flex flex-col gap-2"
            >
              {/* Name */}
              {edit?._id === item._id ? (
                <input
                  value={edit.name}
                  onChange={(e) =>
                    setEdit({ ...edit, name: e.target.value })
                  }
                  className="px-3 py-2 rounded bg-gray-900 border border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              ) : (
                <p className="text-lg text-cyan-300 font-semibold">
                  {item.name}
                </p>
              )}

              {/* Age */}
              {edit?._id === item._id ? (
                <input
                  value={edit.age}
                  onChange={(e) =>
                    setEdit({ ...edit, age: e.target.value })
                  }
                  className="px-3 py-2 rounded bg-gray-900 border border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              ) : (
                <p className="text-sm text-gray-300">
                  Age: {item.age}
                </p>
              )}

              {/* Buttons */}
              {edit?._id === item._id ? (
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={update}
                    className="flex-1 py-2 rounded bg-cyan-500 hover:bg-cyan-400 text-black font-semibold shadow-[0_0_15px_#06b6d4]"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => setEdit(null)}
                    className="flex-1 py-2 rounded bg-red-500 hover:bg-red-400 text-white font-semibold shadow-[0_0_15px_#ef4444]"
                  >
                    Cancel
                  </button>
                </div>
              ) : (

                <>
                  <button
                  onClick={() => setEdit(item)}
                  className="mt-2 py-2 rounded bg-cyan-500 hover:bg-cyan-400 text-black font-semibold shadow-[0_0_15px_#06b6d4]"
                >
                  Edit
                </button>


                  <button
                  onClick={() => remove(item._id)}
                  className="mt-2 py-2 rounded bg-cyan-500 hover:bg-cyan-400 text-black font-semibold shadow-[0_0_15px_#06b6d4]"
                >
                  Delete
                </button>
                
                </>
              


              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
