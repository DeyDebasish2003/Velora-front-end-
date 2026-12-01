const InputField = ({
    label,
    id,
    type,
    errors,
    register,
    required,
    message,
    className,
    min,
    value,
    placeholder,
}) => {
    return (
        <div className="flex flex-col gap-1.5 w-full">
            <label
                htmlFor={id}
                className={`${
                    className ? className : ""
                } font-semibold text-sm text-slate-300`}
            >
                {label}
            </label>
            <input
                type={type}
                id={id}
                placeholder={placeholder}
                className={`${
                    className ? className : ""
                } px-3 py-2.5 border outline-none bg-slate-800 text-slate-100 placeholder-slate-400 rounded-lg text-sm transition-colors ${
                    errors[id]?.message
                        ? "border-rose-500 focus:border-rose-400"
                        : "border-slate-700 focus:border-amber-500"
                }`}
                {...register(id, {
                    required: { value: required, message },
                    minLength: min
                        ? { value: min, message: `Minimum ${min} character is required` }
                        : null,
                    pattern:
                        type === "email"
                            ? {
                                  value: /^[a-zA-Z0-9]+@(?:[a-zA-Z0-9]+\.)+com+$/,
                                  message: "Invalid email",
                              }
                            : type === "url"
                            ? {
                                  value: /^(https?:\/\/)?(([a-zA-Z0-9\u00a1-\uffff-]+\.)+[a-zA-Z\u00a1-\uffff]{2,})(:\d{2,5})?(\/[^\s]*)?$/,
                                  message: "Please enter a valid url",
                              }
                            : null,
                })}
            />

            {errors[id]?.message && (
                <p className="text-sm font-semibold text-rose-400 mt-0.5">
                    {errors[id]?.message}
                </p>
            )}
        </div>
    );
};

export default InputField;