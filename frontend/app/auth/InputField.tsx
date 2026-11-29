interface InputFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  name: string;
}

export default function InputField({
  label,
  type = "text",
  placeholder,
  name,
}: InputFieldProps) {
  return (
    <div className="mb-5">
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-blue-500 focus:outline-none"
      />
    </div>
  );
}