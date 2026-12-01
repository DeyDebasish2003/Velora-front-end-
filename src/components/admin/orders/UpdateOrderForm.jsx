import { Button, FormControl, FormHelperText, MenuItem, Select } from '@mui/material';
import React, { useState } from 'react';
import Spinners from '../../shared/Spinners';
import { useDispatch, useSelector } from 'react-redux';
import { updateOrderStatusFromDashboard } from '../../../store/actions';
import toast from 'react-hot-toast';

const ORDER_STATUSES = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
    "Accepted",
];

const UpdateOrderForm = ({ setOpen, selectedId, selectedItem, loader, setLoader }) => {
    const [orderStatus, setOrderStatus] = useState(selectedItem?.status || 'Accepted');
    const [error, setError] = useState("");
    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);
    const isAdmin = user && user?.roles?.includes("ROLE_ADMIN");

    const updateOrderStatus = (e) => {
        e.preventDefault();
        if (!orderStatus) {
            setError("Order status is required");
            return;
        }
        dispatch(
            updateOrderStatusFromDashboard(
                selectedId,
                orderStatus,
                toast,
                setLoader,
                isAdmin
            )
        );
    };

    return (
        <div className="flex-1 flex flex-col h-full text-slate-100">
            <form className="flex flex-col justify-between flex-1 gap-6" onSubmit={updateOrderStatus}>
                <FormControl fullWidth variant="outlined" error={!!error}>
                    <label
                        htmlFor="order-status-select"
                        className="block text-sm font-medium text-slate-300 mb-2"
                    >
                        Order Status
                    </label>

                    <Select
                        id="order-status-select"
                        value={orderStatus}
                        onChange={(e) => {
                            setOrderStatus(e.target.value);
                            setError("");
                        }}
                        sx={{
                            color: "#f8fafc",
                            backgroundColor: "#1e293b",
                            borderRadius: "8px",
                            "& .MuiOutlinedInput-notchedOutline": {
                                borderColor: "#334155",
                            },
                            "&:hover .MuiOutlinedInput-notchedOutline": {
                                borderColor: "#64748b",
                            },
                            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                borderColor: "#f59e0b",
                            },
                            "& .MuiSvgIcon-root": {
                                color: "#cbd5e1",
                            },
                        }}
                        MenuProps={{
                            PaperProps: {
                                sx: {
                                    backgroundColor: "#0f172a",
                                    color: "#f1f5f9",
                                    border: "1px solid #334155",
                                    "& .MuiMenuItem-root:hover": {
                                        backgroundColor: "#1e293b",
                                    },
                                    "& .MuiMenuItem-root.Mui-selected": {
                                        backgroundColor: "rgba(245, 158, 11, 0.15)",
                                        color: "#f59e0b",
                                    },
                                    "& .MuiMenuItem-root.Mui-selected:hover": {
                                        backgroundColor: "rgba(245, 158, 11, 0.25)",
                                    },
                                },
                            },
                        }}
                    >
                        {ORDER_STATUSES.map((status) => (
                            <MenuItem key={status} value={status}>
                                {status}
                            </MenuItem>
                        ))}
                    </Select>

                    {error && (
                        <FormHelperText sx={{ color: "#f87171" }}>
                            {error}
                        </FormHelperText>
                    )}
                </FormControl>

                <div className="flex w-full justify-between items-center pt-4 border-t border-slate-800">
                    <Button
                        disabled={loader}
                        onClick={() => setOpen(false)}
                        variant="outlined"
                        sx={{
                            color: "#e2e8f0",
                            borderColor: "#475569",
                            py: "10px",
                            px: "16px",
                            fontSize: "0.875rem",
                            fontWeight: 500,
                            "&:hover": {
                                borderColor: "#94a3b8",
                                backgroundColor: "rgba(148, 163, 184, 0.1)",
                            },
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        disabled={loader}
                        type="submit"
                        variant="contained"
                        sx={{
                            backgroundColor: "#f59e0b",
                            color: "#020617",
                            py: "10px",
                            px: "20px",
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            "&:hover": {
                                backgroundColor: "#fbbf24",
                            },
                            "&.Mui-disabled": {
                                backgroundColor: "rgba(245, 158, 11, 0.4)",
                                color: "#020617",
                            },
                        }}
                    >
                        {loader ? (
                            <div className="flex gap-2 items-center">
                                <Spinners /> Loading...
                            </div>
                        ) : (
                            "Update"
                        )}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default UpdateOrderForm;