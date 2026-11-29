
"use client";

import {
    useEffect,
    useRef,
    useState,
    type FormEvent,
    type ReactNode,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    FaArrowLeft,
    FaArrowRight,
    FaCheckCircle,
    FaHeartbeat,
    FaPlus,
    FaRegSave,
    FaShieldAlt,
    FaStethoscope,
    FaTrashAlt,
    FaClock,
    FaTimesCircle,
} from "react-icons/fa";
import api from "@/services/api";

type User = {
    id: number;
    full_name: string;
    email: string;
    role: string;
    date_of_birth?: string | null;
    gender?: string | null;
    phone?: string | null;
};

type Values = {
    full_name: string;
    date_of_birth: string;
    gender: string;
    email: string;
    phone: string;
    practice_country: string;
    nationality: string;
    id_type: string;
    id_number: string;
    medical_council: string;
    license_number: string;
    license_issue_date: string;
    license_expiry_date: string;
    license_type: string;
    disciplinary_history: string;
    disciplinary_details: string;
    specialization: string;
    specialist_registration_number: string;
    experience_years: string;
    hospital_clinic: string;
    insurance_provider: string;
    policy_number: string;
    policy_expiry_date: string;
    licensed_scope: string;
};

type Qualification = {
    id: number;
    country: string;
    university: string;
    otherUniversity: string;
    degree: string;
    graduationYear: string;
};

type CountryInfo = {
    code: string;
    council: string;
    ids: string[];
    universities: string[];
};

const COUNTRY_DATA: Record<string, CountryInfo> = {
    Pakistan: {
        code: "+92",
        council: "Pakistan Medical and Dental Council (PMDC)",
        ids: ["CNIC", "Passport"],
        universities: [
            "Aga Khan University",
            "Dow University of Health Sciences",
            "King Edward Medical University",
            "Allama Iqbal Medical College",
            "Rawalpindi Medical University",
            "Khyber Medical University",
            "Liaquat University of Medical & Health Sciences",
            "Army Medical College",
            "Shifa College of Medicine",
            "Ziauddin University",
            "Jinnah Sindh Medical University",
            "Nishtar Medical University",
        ],
    },
    India: {
        code: "+91",
        council: "National Medical Commission (NMC)",
        ids: ["Aadhaar", "Passport", "PAN"],
        universities: [
            "AIIMS New Delhi",
            "Maulana Azad Medical College",
            "Christian Medical College, Vellore",
            "JIPMER Puducherry",
            "Armed Forces Medical College",
            "Grant Medical College",
            "Kasturba Medical College",
            "King George's Medical University",
            "Madras Medical College",
        ],
    },
    Bangladesh: {
        code: "+880",
        council: "Bangladesh Medical and Dental Council (BMDC)",
        ids: ["National ID", "Passport"],
        universities: [
            "Dhaka Medical College",
            "Sir Salimullah Medical College",
            "Mymensingh Medical College",
            "Chittagong Medical College",
            "Rajshahi Medical College",
            "Sylhet MAG Osmani Medical College",
            "Bangabandhu Sheikh Mujib Medical University",
        ],
    },
    "United Kingdom": {
        code: "+44",
        council: "General Medical Council (GMC)",
        ids: ["Passport", "Driving licence", "BRP"],
        universities: [
            "University of Oxford",
            "University of Cambridge",
            "Imperial College London",
            "King's College London",
            "UCL",
            "University of Edinburgh",
            "University of Manchester",
            "University of Glasgow",
            "University of Birmingham",
            "Cardiff University",
        ],
    },
    "United States": {
        code: "+1",
        council: "State medical licensing board",
        ids: ["Driver license", "Passport", "State ID"],
        universities: [
            "Harvard Medical School",
            "Johns Hopkins University",
            "Stanford University",
            "Mayo Clinic Alix School",
            "UCSF",
            "Duke University",
            "University of Pennsylvania (Perelman)",
            "Columbia (Vagelos)",
            "Washington University in St. Louis",
            "University of Michigan",
        ],
    },
    "United Arab Emirates": {
        code: "+971",
        council: "DHA / DOH / MOHAP (as applicable)",
        ids: ["Emirates ID", "Passport"],
        universities: [
            "Mohammed Bin Rashid University of Medicine",
            "Khalifa University",
            "UAE University",
            "University of Sharjah",
            "Gulf Medical University",
            "RAK Medical & Health Sciences University",
        ],
    },
    "Saudi Arabia": {
        code: "+966",
        council: "Saudi Commission for Health Specialties (SCFHS)",
        ids: ["Iqama", "National ID", "Passport"],
        universities: [
            "King Saud University",
            "King Abdulaziz University",
            "King Faisal University",
            "Imam Abdulrahman Bin Faisal University",
            "Umm Al-Qura University",
            "Alfaisal University",
        ],
    },
    Egypt: {
        code: "+20",
        council: "Egyptian Medical Syndicate",
        ids: ["National ID", "Passport"],
        universities: [
            "Cairo University",
            "Ain Shams University",
            "Alexandria University",
            "Mansoura University",
            "Assiut University",
            "Tanta University",
        ],
    },
};

const COUNTRIES = Object.keys(COUNTRY_DATA);

const SPECIALTIES = [
    "General physician",
    "Pediatrics",
    "Gynecology",
    "Dermatology",
    "Cardiology",
    "Psychiatry",
    "Orthopedics",
    "ENT",
    "Neurology",
    "Other",
];

const DEGREES = [
    "MBBS",
    "MD",
    "MS",
    "FCPS",
    "MRCP",
    "MRCS",
    "FRCS",
    "DNB",
    "Diploma",
];

const STEPS = [
    { id: "personal", title: "Personal details" },
    { id: "identity", title: "Identity verification" },
    { id: "license", title: "Medical license" },
    { id: "qualifications", title: "Qualifications" },
    { id: "workplace", title: "Specialty and workplace" },
    { id: "insurance", title: "Insurance and scope" },
    { id: "consent", title: "Consent" },
];

const CONSENT_TEXT = [
    "I confirm all information and documents are true and belong to me.",
    "I allow the platform to verify my details with my medical council and other sources.",
    "I accept the terms of service and privacy policy.",
    "I understand AI tools only assist me. I remain responsible for every clinical decision.",
    "I will follow the platform's prescribing rules, including limits on controlled drugs.",
    "I agree to keep patient information confidential.",
];

const DRAFT_KEY = "ai-doctor-professional-draft";

const EMPTY: Values = {
    full_name: "",
    date_of_birth: "",
    gender: "",
    email: "",
    phone: "",
    practice_country: "",
    nationality: "",
    id_type: "",
    id_number: "",
    medical_council: "",
    license_number: "",
    license_issue_date: "",
    license_expiry_date: "",
    license_type: "",
    disciplinary_history: "",
    disciplinary_details: "",
    specialization: "",
    specialist_registration_number: "",
    experience_years: "",
    hospital_clinic: "",
    insurance_provider: "",
    policy_number: "",
    policy_expiry_date: "",
    licensed_scope: "",
};

const inputStyle =
    "mt-2 w-full rounded-xl bg-slate-50 px-4 py-3 text-sm " +
    "text-slate-900 outline-none ring-1 ring-slate-200 " +
    "focus:bg-white focus:ring-2 focus:ring-indigo-500";

function Field({
    label,
    name,
    value,
    onChange,
    type = "text",
    required = false,
    readOnly = false,
    placeholder,
    min,
    max,
    list,
}: {
    label: string;
    name: string;
    value: string;
    onChange: (value: string) => void;
    type?: string;
    required?: boolean;
    readOnly?: boolean;
    placeholder?: string;
    min?: string | number;
    max?: string | number;
    list?: string;
}) {
    return (
        <div className="min-w-0">
            <label
                htmlFor={name}
                className="text-sm font-semibold text-slate-700"
            >
                {label}
                {required && <span className="text-rose-500"> *</span>}
            </label>
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                required={required}
                readOnly={readOnly}
                placeholder={placeholder}
                min={min}
                max={max}
                list={list}
                onChange={(e) => onChange(e.target.value)}
                className={`${inputStyle} ${readOnly ? "bg-slate-100 text-slate-500" : ""
                    }`}
            />
        </div>
    );
}

function Choice({
    label,
    name,
    value,
    options,
    onChange,
    required = false,
    placeholder = "Select an option",
}: {
    label: string;
    name: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
    required?: boolean;
    placeholder?: string;
}) {
    return (
        <div className="min-w-0">
            <label
                htmlFor={name}
                className="text-sm font-semibold text-slate-700"
            >
                {label}
                {required && <span className="text-rose-500"> *</span>}
            </label>
            <select
                id={name}
                name={name}
                value={value}
                required={required}
                onChange={(e) => onChange(e.target.value)}
                className={inputStyle}
            >
                <option value="">{placeholder}</option>
                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    );
}

function DocumentUpload({
    label,
    name,
    required = false,
    isCV = false,
    onPick,
}: {
    label: string;
    name: string;
    required?: boolean;
    isCV?: boolean;
    onPick: (input: HTMLInputElement) => void;
}) {
    return (
        <div className="min-w-0 rounded-xl bg-slate-50 p-4">
            <label
                htmlFor={name}
                className="text-sm font-semibold text-slate-700"
            >
                {label}
                {required && <span className="text-rose-500"> *</span>}
            </label>

            <input
                id={name}
                name={name}
                type="file"
                required={required}
                accept={
                    isCV
                        ? ".pdf,.doc,.docx"
                        : ".pdf,.jpg,.jpeg,.png"
                }
                onChange={(e) => onPick(e.currentTarget)}
                className="mt-3 block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-100 file:px-3 file:py-2 file:font-semibold file:text-indigo-700"
            />

            <p className="mt-2 text-xs text-slate-500">
                {isCV
                    ? "PDF, DOC or DOCX — maximum 10 MB."
                    : "PDF, JPG or PNG — maximum 5 MB."}
            </p>
        </div>
    );
}

function Section({
    id,
    number,
    title,
    hint,
    children,
}: {
    id: string;
    number: number;
    title: string;
    hint: string;
    children: ReactNode;
}) {
    return (
        <fieldset
            id={id}
            className="min-w-0 scroll-mt-28 rounded-3xl bg-white p-5 shadow-sm sm:p-7"
        >
            <legend className="sr-only">{title}</legend>

            <div className="mb-6 flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-700">
                    {number}
                </span>

                <div>
                    <h2 className="text-xl font-bold text-slate-900">
                        {title}
                    </h2>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                        {hint}
                    </p>
                </div>
            </div>

            {children}
        </fieldset>
    );
}

export default function ApplyDoctorPage() {
    const router = useRouter();
    const formRef = useRef<HTMLFormElement>(null);
    const nextId = useRef(2);

    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [values, setValues] = useState<Values>(EMPTY);

    const [qualifications, setQualifications] = useState<
        Qualification[]
    >([
        {
            id: 1,
            country: "",
            university: "",
            otherUniversity: "",
            degree: "",
            graduationYear: "",
        },
    ]);

    const [consents, setConsents] = useState<boolean[]>(
        Array(6).fill(false)
    );

    const [existing, setExisting] = useState<{
        status: string;
        review_notes?: string | null;
    } | null>(null);

    const [checkFailed, setCheckFailed] = useState(false);
    const [activeStep, setActiveStep] = useState(0);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const now = new Date();
    const today = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0"),
    ].join("-");

    const year = now.getFullYear();

    const foreignQualification = qualifications.some(
        (q) =>
            q.country &&
            values.practice_country &&
            q.country !== values.practice_country
    );

    const specialist =
        values.specialization !== "" &&
        values.specialization !== "General physician";

    const change = (key: keyof Values, value: string) => {
        setValues((prev) => ({ ...prev, [key]: value }));
    };

    useEffect(() => {
        let active = true;

        async function initialize() {
            if (!localStorage.getItem("access_token")) {
                router.replace("/login");
                return;
            }

            try {
                const response = await api.get<User>("/auth/me");
                if (!active) return;

                setUser(response.data);

                setValues((prev) => ({
                    ...prev,
                    full_name: response.data.full_name,
                    email: response.data.email,
                    date_of_birth:
                        response.data.date_of_birth || prev.date_of_birth,
                    gender: response.data.gender || prev.gender,
                    phone: response.data.phone || prev.phone,
                }));

                try {
                    const result = await api.get<{
                        status: string;
                        review_notes?: string | null;
                    }>("/doctor/application/me");

                    if (active) setExisting(result.data);
                } catch (err: unknown) {
                    const status = (
                        err as { response?: { status?: number } }
                    )?.response?.status;

                    if (status !== 404 && active) {
                        setCheckFailed(true);
                        setError(
                            "Unable to check existing application status."
                        );
                    }
                }
            } catch (err: unknown) {
                const status = (
                    err as { response?: { status?: number } }
                )?.response?.status;

                if (status === 401) {
                    localStorage.removeItem("access_token");
                    router.replace("/login");
                } else if (active) {
                    setError("Unable to load your account.");
                }
            } finally {
                if (active) setLoading(false);
            }
        }

        void initialize();

        return () => {
            active = false;
        };
    }, [router]);

    useEffect(() => {
        try {
            const saved = sessionStorage.getItem(DRAFT_KEY);
            if (!saved) return;

            const draft = JSON.parse(saved);

            setValues((prev) => ({
                ...prev,
                practice_country: draft.practice_country || "",
                specialization: draft.specialization || "",
                hospital_clinic: draft.hospital_clinic || "",
                experience_years: draft.experience_years || "",
                licensed_scope: draft.licensed_scope || "",
            }));

            if (
                Array.isArray(draft.qualifications) &&
                draft.qualifications.length
            ) {
                const restored: Qualification[] =
                    draft.qualifications.map(
                        (q: Qualification, index: number) => ({
                            id: index + 1,
                            country: q.country || "",
                            university: q.university || "",
                            otherUniversity: q.otherUniversity || "",
                            degree: q.degree || "",
                            graduationYear: q.graduationYear || "",
                        })
                    );

                setQualifications(restored);
                nextId.current = restored.length + 1;
            }
        } catch {
            // Invalid local draft ignored.
        }
    }, []);

    function changeCountry(country: string) {
        setValues((prev) => ({
            ...prev,
            practice_country: country,
            medical_council: COUNTRY_DATA[country]?.council || "",
            id_type: "",
        }));
    }

    function updateQualification(
        id: number,
        key: keyof Omit<Qualification, "id">,
        value: string
    ) {
        setQualifications((prev) =>
            prev.map((q) => {
                if (q.id !== id) return q;

                if (key === "country") {
                    return {
                        ...q,
                        country: value,
                        university:
                            value === "Other country"
                                ? "Other (not listed)"
                                : "",
                        otherUniversity: "",
                    };
                }

                if (key === "university") {
                    return {
                        ...q,
                        university: value,
                        otherUniversity: "",
                    };
                }

                return { ...q, [key]: value };
            })
        );
    }

    function pickFile(input: HTMLInputElement) {
        const file = input.files?.[0];
        if (!file) return;

        const limit =
            (input.name === "cv" ? 10 : 5) * 1024 * 1024;

        if (file.size > limit) {
            input.value = "";
            setError("Selected document exceeds its size limit.");
        } else {
            setError("");
        }
    }

    function saveDraft() {
        try {
            sessionStorage.setItem(
                DRAFT_KEY,
                JSON.stringify({
                    practice_country: values.practice_country,
                    specialization: values.specialization,
                    hospital_clinic: values.hospital_clinic,
                    experience_years: values.experience_years,
                    licensed_scope: values.licensed_scope,
                    qualifications,
                })
            );

            setMessage(
                "Basic professional draft saved in this browser tab. Identity data and documents were not saved."
            );
            setError("");
        } catch {
            setError("Unable to save the draft.");
        }
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (submitting || existing || submitted || checkFailed) return;

        setError("");
        setMessage("");

        const form = event.currentTarget;

        if (!form.checkValidity()) {
            const invalid = form.querySelector<
                HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
            >(":invalid");

            invalid?.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });

            invalid?.focus({ preventScroll: true });
            form.reportValidity();
            setError("Please complete all required fields.");
            return;
        }

        if (
            values.license_issue_date > today ||
            values.license_expiry_date <= today ||
            values.license_expiry_date <= values.license_issue_date
        ) {
            setError("Enter valid, current medical license dates.");
            return;
        }

        if (
            values.policy_expiry_date &&
            values.policy_expiry_date < today
        ) {
            setError("Insurance policy expiry date is in the past.");
            return;
        }

        if (
            !Number.isInteger(Number(values.experience_years)) ||
            Number(values.experience_years) < 0 ||
            Number(values.experience_years) > 70
        ) {
            setError("Experience must be between 0 and 70 years.");
            return;
        }

        if (qualifications.length > 12) {
            setError("A maximum of 12 qualifications is supported.");
            return;
        }

        if (!consents.every(Boolean)) {
            setError("Please accept all consent statements.");
            return;
        }

        const body = new FormData(form);

        body.set("email", user?.email || "");
        body.set(
            "qualifications_json",
            JSON.stringify(qualifications)
        );
        body.set(
            "consent_flags",
            JSON.stringify(consents)
        );

        setSubmitting(true);

        try {
            await api.post("/doctor/apply", body);

            sessionStorage.removeItem(DRAFT_KEY);
            setSubmitted(true);

            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (err: unknown) {
            const status = (
                err as { response?: { status?: number } }
            )?.response?.status;

            if (status === 401) {
                setError("Session expired. Please log in again.");
            } else if (status === 409) {
                setError(
                    "An application or matching license already exists."
                );
            } else if (status === 413) {
                setError("Uploaded file exceeds the server limit.");
            } else if (status === 422) {
                setError(
                    "Please check your details, documents, and form fields."
                );
            } else {
                setError(
                    "The server did not confirm submission. Please try again."
                );
            }
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-slate-50 text-indigo-700">
                <FaHeartbeat className="mr-3 animate-pulse" />
                Loading application...
            </main>
        );
    }

    if (!user) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 p-6">
                <p>{error || "Please sign in to continue."}</p>
                <Link
                    href="/login"
                    className="rounded-xl bg-indigo-600 px-5 py-3 text-white"
                >
                    Go to Login
                </Link>
            </main>
        );
    }

    return (
        <div className="min-h-screen bg-[#F5F7FC] text-slate-800">
            <header className="bg-white shadow-sm">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-3 text-white">
                            <FaHeartbeat />
                        </div>
                        <div>
                            <p className="font-extrabold text-slate-900">
                                AI Digital Doctor
                            </p>
                            <p className="text-xs text-slate-500">
                                Professional verification
                            </p>
                        </div>
                    </div>

                    <Link
                        href="/patient"
                        className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-2 text-sm font-semibold"
                    >
                        <FaArrowLeft />
                        <span className="hidden sm:inline">Health Hub</span>
                        <span className="sm:hidden">Back</span>
                    </Link>
                </div>
            </header>

            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
                <section className="mb-8 rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 p-8 text-white shadow-lg">
                    <p className="flex items-center gap-2 text-sm text-indigo-100">
                        <FaStethoscope />
                        Professional registration
                    </p>

                    <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                        Join as a Doctor
                    </h1>

                    <p className="mt-3 max-w-3xl text-sm leading-7 text-indigo-100">
                        Submit your identity, qualifications and medical license
                        for verification. Doctor privileges are granted only after
                        administrative approval.
                    </p>
                </section>

                {existing || submitted ? (

                    <section className="mx-auto max-w-2xl rounded-3xl bg-white p-6 text-center shadow-sm sm:p-10">
                        {(() => {
                            const status = submitted
                                ? "pending"
                                : (existing?.status ?? "pending").toLowerCase();

                            const isPending = status === "pending";
                            const isApproved = status === "approved";
                            const isRejected = status === "rejected";

                            return (
                                <>
                                    {/* Status Icon */}
                                    <div
                                        className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${isApproved
                                                ? "bg-emerald-100 text-emerald-600"
                                                : isRejected
                                                    ? "bg-rose-100 text-rose-600"
                                                    : "bg-amber-100 text-amber-600"
                                            }`}
                                    >
                                        {isApproved ? (
                                            <FaCheckCircle className="text-4xl" />
                                        ) : isRejected ? (
                                            <FaTimesCircle className="text-4xl" />
                                        ) : (
                                            <FaClock className="text-4xl" />
                                        )}
                                    </div>

                                    {/* Heading */}
                                    <h2 className="mt-6 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                                        {isApproved
                                            ? "Application Approved"
                                            : isRejected
                                                ? "Application Not Approved"
                                                : "Application Under Review"}
                                    </h2>

                                    {/* Status Badge */}
                                    <span
                                        className={`mt-4 inline-flex rounded-full px-4 py-2 text-sm font-bold ${isApproved
                                                ? "bg-emerald-50 text-emerald-700"
                                                : isRejected
                                                    ? "bg-rose-50 text-rose-700"
                                                    : "bg-amber-50 text-amber-700"
                                            }`}
                                    >
                                        {isApproved
                                            ? "Approved"
                                            : isRejected
                                                ? "Rejected"
                                                : "Pending Verification"}
                                    </span>

                                    {/* Description */}
                                    <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-slate-600">
                                        {isApproved
                                            ? "Your doctor application has been approved. You can now access your Doctor Dashboard."
                                            : isRejected
                                                ? "Your doctor application was not approved. You can continue using your Patient Dashboard."
                                                : "Your doctor application has been submitted successfully. Our administration team will review your identity, medical qualifications, and professional license."}
                                    </p>

                                    {/* Review notes */}
                                    {existing?.review_notes && (
                                        <div className="mt-6 rounded-xl bg-slate-50 p-4 text-left">
                                            <p className="text-sm font-semibold text-slate-800">
                                                Application Review Notes
                                            </p>

                                            <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                                                {existing.review_notes}
                                            </p>
                                        </div>
                                    )}

                                    {/* Patient access information */}
                                    {!isApproved && (
                                        <div className="mt-7 rounded-2xl border border-blue-100 bg-blue-50 p-5">
                                            <div className="flex items-center justify-center gap-2 text-blue-800">
                                                <FaCheckCircle />
                                                <h3 className="font-bold">
                                                    Your Patient Account Is Still Active
                                                </h3>
                                            </div>

                                            <p className="mt-3 text-sm leading-6 text-blue-700">
                                                You can continue using your Patient Dashboard
                                                while your application is being reviewed.
                                            </p>
                                        </div>
                                    )}

                                    {/* Dashboard button */}
                                    <Link
                                        href={isApproved ? "/doctor" : "/patient"}
                                        className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4 text-sm font-bold text-white shadow-md transition hover:from-blue-700 hover:to-indigo-700 sm:w-auto"
                                    >
                                        {isApproved
                                            ? "Go to Doctor Dashboard"
                                            : "Return to Patient Dashboard"}

                                        <FaArrowRight />
                                    </Link>

                                    {/* Help information */}
                                    {!isApproved && (
                                        <p className="mt-5 text-xs leading-6 text-slate-500">
                                            You do not need to create another account.
                                            Your existing login credentials will continue to work.
                                        </p>
                                    )}
                                </>
                            );
                        })()}
                    </section>


                ) : (
                    <div className="grid items-start gap-6 lg:grid-cols-[255px_minmax(0,1fr)]">
                        <aside className="rounded-3xl bg-white p-4 shadow-sm lg:sticky lg:top-6">
                            <p className="px-3 py-3 text-xs font-bold uppercase text-slate-500">
                                Application Steps
                            </p>

                            <nav className="flex gap-1 overflow-x-auto lg:flex-col">
                                {STEPS.map((step, index) => (
                                    <a
                                        key={step.id}
                                        href={`#${step.id}`}
                                        onClick={() => setActiveStep(index)}
                                        className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-xs font-semibold sm:text-sm ${activeStep === index
                                                ? "bg-indigo-50 text-indigo-700"
                                                : "text-slate-500 hover:bg-slate-50"
                                            }`}
                                    >
                                        <span
                                            className={`flex h-7 w-7 items-center justify-center rounded-full ${activeStep === index
                                                    ? "bg-indigo-600 text-white"
                                                    : "bg-slate-100"
                                                }`}
                                        >
                                            {index + 1}
                                        </span>
                                        <span>{step.title}</span>
                                    </a>
                                ))}
                            </nav>
                        </aside>

                        <form
                            ref={formRef}
                            onSubmit={handleSubmit}
                            noValidate
                            className="min-w-0 space-y-6"
                        >
                            <Section
                                id="personal"
                                number={1}
                                title="Personal details"
                                hint="Enter your legal name exactly as shown on your identity document and medical certificates."
                            >
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div className="sm:col-span-2">
                                        <Field
                                            name="full_name"
                                            label="Full legal name"
                                            value={values.full_name}
                                            onChange={(v) => change("full_name", v)}
                                            required
                                        />
                                        <p className="mt-2 text-xs text-indigo-600">
                                            You may correct your legal name here without
                                            changing your existing profile while pending.
                                        </p>
                                    </div>

                                    <Field
                                        name="date_of_birth"
                                        label="Date of birth"
                                        type="date"
                                        max={today}
                                        value={values.date_of_birth}
                                        onChange={(v) => change("date_of_birth", v)}
                                        required
                                    />

                                    <Choice
                                        name="gender"
                                        label="Gender"
                                        value={values.gender}
                                        onChange={(v) => change("gender", v)}
                                        options={["Female", "Male", "Other"]}
                                        required
                                    />

                                    <Field
                                        name="email"
                                        label="Account email"
                                        type="email"
                                        value={values.email}
                                        onChange={(v) => change("email", v)}
                                        readOnly
                                        required
                                    />

                                    <Field
                                        name="phone"
                                        label="Phone"
                                        type="tel"
                                        value={values.phone}
                                        onChange={(v) => change("phone", v)}
                                        placeholder={
                                            COUNTRY_DATA[values.practice_country]?.code ||
                                            "+92"
                                        }
                                        required
                                    />

                                    <Choice
                                        name="practice_country"
                                        label="Country you practice in"
                                        value={values.practice_country}
                                        onChange={changeCountry}
                                        options={COUNTRIES}
                                        required
                                    />

                                    <Field
                                        name="nationality"
                                        label="Nationality"
                                        value={values.nationality}
                                        onChange={(v) => change("nationality", v)}
                                        required
                                    />
                                </div>

                                <p className="mt-5 rounded-xl bg-indigo-50 p-4 text-xs leading-6 text-indigo-800">
                                    Your existing account will be used for login. A new
                                    password is not required. Email and phone OTP
                                    verification need separately configured services and
                                    are not performed by this form.
                                </p>
                            </Section>

                            <Section
                                id="identity"
                                number={2}
                                title="Identity verification"
                                hint="Upload clear identity documents, with all corners visible."
                            >
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <Choice
                                        name="id_type"
                                        label="Identity document type"
                                        value={values.id_type}
                                        onChange={(v) => change("id_type", v)}
                                        options={
                                            COUNTRY_DATA[values.practice_country]?.ids || []
                                        }
                                        required
                                    />

                                    <Field
                                        name="id_number"
                                        label="Identity document number"
                                        value={values.id_number}
                                        onChange={(v) => change("id_number", v)}
                                        required
                                    />

                                    <DocumentUpload
                                        name="id_front"
                                        label="Identity document front"
                                        required
                                        onPick={pickFile}
                                    />

                                    <DocumentUpload
                                        name="id_back"
                                        label="Identity document back"
                                        required
                                        onPick={pickFile}
                                    />

                                    <div className="sm:col-span-2">
                                        <DocumentUpload
                                            name="id_selfie"
                                            label="Selfie holding identity document"
                                            required
                                            onPick={pickFile}
                                        />
                                    </div>
                                </div>
                            </Section>

                            <Section
                                id="license"
                                number={3}
                                title="Medical license"
                                hint="The administrator must verify your registration with the relevant medical council."
                            >
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <Field
                                        name="medical_council"
                                        label="Medical council"
                                        value={values.medical_council}
                                        onChange={(v) => change("medical_council", v)}
                                        required
                                    />

                                    <Field
                                        name="license_number"
                                        label="Registration number"
                                        value={values.license_number}
                                        onChange={(v) => change("license_number", v)}
                                        required
                                    />

                                    <Field
                                        name="license_issue_date"
                                        label="Issue date"
                                        type="date"
                                        max={today}
                                        value={values.license_issue_date}
                                        onChange={(v) => change("license_issue_date", v)}
                                        required
                                    />

                                    <Field
                                        name="license_expiry_date"
                                        label="Expiry date"
                                        type="date"
                                        value={values.license_expiry_date}
                                        onChange={(v) => change("license_expiry_date", v)}
                                        required
                                    />

                                    <Choice
                                        name="license_type"
                                        label="License type"
                                        value={values.license_type}
                                        onChange={(v) => change("license_type", v)}
                                        options={[
                                            "Full registration",
                                            "Provisional registration",
                                            "Temporary or limited",
                                        ]}
                                        required
                                    />

                                    <DocumentUpload
                                        name="license_certificate"
                                        label="Medical license certificate"
                                        required
                                        onPick={pickFile}
                                    />

                                    <div className="sm:col-span-2">
                                        <Choice
                                            name="disciplinary_history"
                                            label="License suspended, restricted, revoked, or under investigation?"
                                            value={values.disciplinary_history}
                                            onChange={(v) =>
                                                change("disciplinary_history", v)
                                            }
                                            options={["No", "Yes"]}
                                            required
                                        />
                                    </div>

                                    {values.disciplinary_history === "Yes" && (
                                        <div className="sm:col-span-2">
                                            <label
                                                htmlFor="disciplinary_details"
                                                className="text-sm font-semibold"
                                            >
                                                Explanation *
                                            </label>
                                            <textarea
                                                id="disciplinary_details"
                                                name="disciplinary_details"
                                                rows={4}
                                                required
                                                value={values.disciplinary_details}
                                                onChange={(e) =>
                                                    change(
                                                        "disciplinary_details",
                                                        e.target.value
                                                    )
                                                }
                                                className={inputStyle}
                                            />
                                        </div>
                                    )}

                                    {foreignQualification && (
                                        <div className="sm:col-span-2">
                                            <DocumentUpload
                                                name="good_standing_certificate"
                                                label="Certificate of good standing"
                                                required
                                                onPick={pickFile}
                                            />
                                        </div>
                                    )}
                                </div>
                            </Section>

                            <Section
                                id="qualifications"
                                number={4}
                                title="Qualifications"
                                hint="Add your medical degrees, postgraduate qualifications and supporting certificates."
                            >
                                <div className="space-y-4">
                                    {qualifications.map((q, index) => {
                                        const universities =
                                            q.country === "Other country"
                                                ? ["Other (not listed)"]
                                                : [
                                                    ...(COUNTRY_DATA[q.country]
                                                        ?.universities || []),
                                                    ...(q.country
                                                        ? ["Other (not listed)"]
                                                        : []),
                                                ];

                                        return (
                                            <div
                                                key={q.id}
                                                className="rounded-2xl bg-slate-50 p-5"
                                            >
                                                <div className="mb-4 flex items-center justify-between gap-3">
                                                    <h3 className="font-bold text-slate-800">
                                                        Qualification {index + 1}
                                                    </h3>

                                                    {qualifications.length > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setQualifications((prev) =>
                                                                    prev.filter(
                                                                        (item) => item.id !== q.id
                                                                    )
                                                                )
                                                            }
                                                            className="flex items-center gap-2 text-sm text-rose-600"
                                                        >
                                                            <FaTrashAlt />
                                                            Remove
                                                        </button>
                                                    )}
                                                </div>

                                                <div className="grid gap-4 sm:grid-cols-2">
                                                    <Choice
                                                        name={`qualification_country_${q.id}`}
                                                        label="Country of study"
                                                        value={q.country}
                                                        options={[
                                                            ...COUNTRIES,
                                                            "Other country",
                                                        ]}
                                                        onChange={(v) =>
                                                            updateQualification(
                                                                q.id,
                                                                "country",
                                                                v
                                                            )
                                                        }
                                                        required
                                                    />

                                                    <Choice
                                                        name={`qualification_university_${q.id}`}
                                                        label="University"
                                                        value={q.university}
                                                        options={universities}
                                                        onChange={(v) =>
                                                            updateQualification(
                                                                q.id,
                                                                "university",
                                                                v
                                                            )
                                                        }
                                                        required
                                                    />

                                                    {q.university === "Other (not listed)" && (
                                                        <Field
                                                            name={`qualification_other_university_${q.id}`}
                                                            label="University name"
                                                            value={q.otherUniversity}
                                                            onChange={(v) =>
                                                                updateQualification(
                                                                    q.id,
                                                                    "otherUniversity",
                                                                    v
                                                                )
                                                            }
                                                            required
                                                        />
                                                    )}

                                                    <Field
                                                        name={`qualification_degree_${q.id}`}
                                                        label="Degree or certificate"
                                                        value={q.degree}
                                                        onChange={(v) =>
                                                            updateQualification(q.id, "degree", v)
                                                        }
                                                        placeholder="MBBS, FCPS, MRCP..."
                                                        list="medical-degrees"
                                                        required
                                                    />

                                                    <Field
                                                        name={`qualification_year_${q.id}`}
                                                        label="Graduation year"
                                                        type="number"
                                                        min={1950}
                                                        max={year}
                                                        value={q.graduationYear}
                                                        onChange={(v) =>
                                                            updateQualification(
                                                                q.id,
                                                                "graduationYear",
                                                                v
                                                            )
                                                        }
                                                        required
                                                    />

                                                    <DocumentUpload
                                                        name={`qualification_certificate_${q.id}`}
                                                        label="Degree certificate"
                                                        required
                                                        onPick={pickFile}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <datalist id="medical-degrees">
                                    {DEGREES.map((degree) => (
                                        <option key={degree} value={degree} />
                                    ))}
                                </datalist>

                                <button
                                    type="button"
                                    disabled={qualifications.length >= 12}
                                    onClick={() =>
                                        setQualifications((prev) => [
                                            ...prev,
                                            {
                                                id: nextId.current++,
                                                country: "",
                                                university: "",
                                                otherUniversity: "",
                                                degree: "",
                                                graduationYear: "",
                                            },
                                        ])
                                    }
                                    className="mt-5 flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-3 text-sm font-semibold text-indigo-700 disabled:opacity-50"
                                >
                                    <FaPlus />
                                    Add another qualification
                                </button>
                            </Section>

                            <Section
                                id="workplace"
                                number={5}
                                title="Specialty and workplace"
                                hint="Specialist registration and an additional certificate are required for specialist applications."
                            >
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <Choice
                                        name="specialization"
                                        label="Primary specialty"
                                        value={values.specialization}
                                        onChange={(v) => change("specialization", v)}
                                        options={SPECIALTIES}
                                        required
                                    />

                                    <Field
                                        name="specialist_registration_number"
                                        label="Specialist registration number"
                                        value={values.specialist_registration_number}
                                        onChange={(v) =>
                                            change(
                                                "specialist_registration_number",
                                                v
                                            )
                                        }
                                        required={specialist}
                                    />

                                    {specialist && (
                                        <div className="sm:col-span-2">
                                            <DocumentUpload
                                                name="specialist_certificate"
                                                label="Specialist certificate"
                                                required
                                                onPick={pickFile}
                                            />
                                        </div>
                                    )}

                                    <Field
                                        name="experience_years"
                                        label="Years of experience"
                                        type="number"
                                        min={0}
                                        max={70}
                                        value={values.experience_years}
                                        onChange={(v) => change("experience_years", v)}
                                        required
                                    />

                                    <Field
                                        name="hospital_clinic"
                                        label="Current hospital or clinic"
                                        value={values.hospital_clinic}
                                        onChange={(v) => change("hospital_clinic", v)}
                                        required
                                    />

                                    <div className="sm:col-span-2">
                                        <DocumentUpload
                                            name="cv"
                                            label="CV (optional)"
                                            isCV
                                            onPick={pickFile}
                                        />
                                    </div>
                                </div>
                            </Section>

                            <Section
                                id="insurance"
                                number={6}
                                title="Insurance and scope"
                                hint="Insurance may be required in some jurisdictions. Specify where you hold permission to practise."
                            >
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <Field
                                        name="insurance_provider"
                                        label="Insurance provider"
                                        value={values.insurance_provider}
                                        onChange={(v) => change("insurance_provider", v)}
                                    />

                                    <Field
                                        name="policy_number"
                                        label="Insurance policy number"
                                        value={values.policy_number}
                                        onChange={(v) => change("policy_number", v)}
                                    />

                                    <Field
                                        name="policy_expiry_date"
                                        label="Policy expiry date"
                                        type="date"
                                        value={values.policy_expiry_date}
                                        onChange={(v) => change("policy_expiry_date", v)}
                                    />

                                    <DocumentUpload
                                        name="insurance_certificate"
                                        label="Insurance certificate"
                                        onPick={pickFile}
                                    />

                                    <div className="sm:col-span-2">
                                        <Field
                                            name="licensed_scope"
                                            label="Countries or states licensed to consult in"
                                            value={values.licensed_scope}
                                            onChange={(v) => change("licensed_scope", v)}
                                            placeholder="e.g. Pakistan"
                                            required
                                        />
                                    </div>
                                </div>
                            </Section>

                            <Section
                                id="consent"
                                number={7}
                                title="Consent"
                                hint="Please read and accept each declaration."
                            >
                                <div className="space-y-3">
                                    {CONSENT_TEXT.map((label, index) => (
                                        <label
                                            key={label}
                                            className="flex cursor-pointer items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm leading-6"
                                        >
                                            <input
                                                name={`consent_${index + 1}`}
                                                type="checkbox"
                                                checked={consents[index]}
                                                required
                                                onChange={(e) =>
                                                    setConsents((prev) =>
                                                        prev.map((v, i) =>
                                                            i === index
                                                                ? e.target.checked
                                                                : v
                                                        )
                                                    )
                                                }
                                                className="mt-1 h-4 w-4 accent-indigo-600"
                                            />

                                            <span>{label}</span>
                                        </label>
                                    ))}
                                </div>
                            </Section>

                            {message && (
                                <p
                                    role="status"
                                    className="rounded-xl bg-indigo-50 p-4 text-sm text-indigo-700"
                                >
                                    {message}
                                </p>
                            )}

                            {error && (
                                <p
                                    role="alert"
                                    className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700"
                                >
                                    {error}
                                </p>
                            )}

                            <div className="sticky bottom-0 z-20 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur">
                                <span className="text-sm text-slate-500">
                                    Status: Draft
                                </span>

                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        onClick={saveDraft}
                                        className="flex items-center gap-2 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700"
                                    >
                                        <FaRegSave />
                                        Save draft
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={submitting || checkFailed}
                                        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50"
                                    >
                                        {submitting
                                            ? "Submitting..."
                                            : "Submit for review"}
                                        <FaArrowRight />
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                )}

                <p className="mt-8 flex items-start gap-2 text-xs leading-6 text-slate-500">
                    <FaShieldAlt className="mt-1 shrink-0 text-indigo-600" />
                    Identity documents and medical records must remain private.
                    Submission is not equivalent to medical council verification
                    or permission to practise.
                </p>
            </div>
        </div>
    );
}
