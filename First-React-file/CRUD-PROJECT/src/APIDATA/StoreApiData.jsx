import { Deletepost } from "./POSTAPI";
import "./StoreApidata.css";
export const StoreApiData = ({ Storedata, onDelete, onEdit }) => {
  const { id, title, body } = Storedata;

  //   function to delete post
  const handledeletebutton = async (id) => {
    try {
      const res = await Deletepost(id);

      if (res.status === 200) {
        onDelete(id);
      }
      // console.log(res);
    } catch (error) {
      console.log(error.message);
    }
  };
  // to update the post

  const handleEditpost = () => {
    onEdit(Storedata);
  };
  return (
    <>
      <li className="card">
        <h2 className="card-id">#{id}</h2>
        <h3 className="card-title">{title}</h3>
        <p className="card-body">{body}</p>

        <div className="btn-group">
          <button
            className="edit-btn"
            onClick={() => {
              handleEditpost();
            }}
          >
            Edit
          </button>
          <button
            className="delete-btn"
            onClick={() => {
              handledeletebutton(id);
            }}
          >
            Delete
          </button>
        </div>
      </li>
    </>
  );
};

// PUT:===>PUT updates the whole content(original) data.
// PATCH:===> PATCH updates the desired data only changes the required most.
