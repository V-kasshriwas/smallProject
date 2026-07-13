import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { Employee } from "../../ApiEndpoints/user.endpoint";
import { apiRequest } from "../../utils/apiClient";
import swal from "sweetalert";
import { Notify } from "../../Components/Notify/Notify";

export const fetchUser = createAsyncThunk(
  "user/fetchUser",
  async (_, thunkAPI) => {
    try {
      const data = await apiRequest(Employee.api.get, {});
      console.log(data, "from api success");
      return data; 
    } catch (err) {
      return thunkAPI.rejectWithValue(err.message);
    }
  },
);

export const deleteEmployee = createAsyncThunk(
  "employee/deleteEmployee",
  async (id, thunkAPI) => {
    try {
      const data = await apiRequest(Employee.api.delete(id), {
        method: "DELETE",
      });
      console.log(data, "response from delete");
      swal(Notify.success);
      thunkAPI.dispatch(fetchUser());
      return data;
    } catch (err) {
      swal(Notify.ApiFailed);
      return thunkAPI.rejectWithValue(err.message);
    }
  },
);

export const addEmployee = createAsyncThunk(
  "employee/addEmployee", async (formData, thunkApi) => {
    try {
      const res = await apiRequest(Employee.api.Add, formData);
      console.log(res, "response");
      if (res)
        swal(Notify.success)
    } catch (err) {
      return thunkAPI.rejectWihValue(err.message);
    }
  }
)

const userSlice = createSlice({
  name: "user",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(deleteEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteEmployee.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(deleteEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addEmployee.pending, (state) => {
        state.loading = true;
        state.loading = null;
      })
      .addCase(addEmployee.fulfilled, (state) => {
        state.loading = false;    
      })
      .addCase(addEmployee.rejected, (action,state) => {
        state.loading = false;
        state.error=action.error.message

    })
  },
});

export default userSlice.reducer;
