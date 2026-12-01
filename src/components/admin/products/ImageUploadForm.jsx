import React, { useRef, useState } from 'react';
import { FaCloudUploadAlt } from 'react-icons/fa';
import Spinners from '../../shared/Spinners';
import { Button } from '@mui/material';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { updateProductImageFromDashboard } from '../../../store/actions';

const ImageUploadForm = ({ setOpen, product }) => {
    const [loader, setLoader] = useState(false);
    const fileInputRef = useRef();
    const [previewImage, setPreviewImage] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const dispatch = useDispatch();

    const { user } = useSelector((state) => state.auth);
    const isAdmin = user && user?.roles?.includes("ROLE_ADMIN");

    const onHandleImageChange = (e) => {
        const file = e.target.files[0];
        if (file && ["image/jpeg", "image/jpg", "image/png"].includes(file.type)) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewImage(reader.result);
            };
            reader.readAsDataURL(file);
            setSelectedFile(file);
        } else {
            toast.error("Please select a valid image file (.jpeg, .jpg, .png)");
            setPreviewImage(null);
            setSelectedFile(null);
        }
    };

    const addNewImageHandler = async (event) => {
        event.preventDefault();
        if (!selectedFile) {
            toast.error("Please select an image before saving.");
            return;
        }

        const formData = new FormData();
        formData.append("image", selectedFile);

        dispatch(
            updateProductImageFromDashboard(
                formData,
                product.id,
                toast,
                setLoader,
                setOpen,
                isAdmin
            )
        );
    };

    const handleClearImage = () => {
        setPreviewImage(null);
        setSelectedFile(null);
        fileInputRef.current.value = null;
    };

    return (
        <div className="flex-1 flex flex-col h-full text-slate-100">
            <form
                className="flex flex-col justify-between flex-1 gap-6"
                onSubmit={addNewImageHandler}
            >
                <div className="flex flex-col gap-4 w-full">
                    <label className="flex flex-col items-center gap-2 cursor-pointer bg-slate-800/60 hover:bg-slate-800 text-amber-400 border-2 border-dashed border-amber-500/60 hover:border-amber-400 rounded-xl p-6 w-full justify-center transition-colors">
                        <FaCloudUploadAlt size={32} />
                        <span className="font-semibold text-sm">Upload Product Image</span>
                        <span className="text-xs text-slate-400">
                            JPEG, JPG, or PNG
                        </span>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={onHandleImageChange}
                            className="hidden"
                            accept=".jpeg, .jpg, .png"
                        />
                    </label>

                    {previewImage && (
                        <div className="inline-flex flex-col items-start gap-3 bg-slate-950 border border-slate-800 p-3 rounded-xl w-fit">
                            <img
                                src={previewImage}
                                alt="Image Preview"
                                className="h-56 w-auto object-contain rounded-lg"
                            />

                            <button
                                type="button"
                                onClick={handleClearImage}
                                className="bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/50 text-rose-400 text-xs font-semibold px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                            >
                                Clear Image
                            </button>
                        </div>
                    )}
                </div>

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

export default ImageUploadForm;