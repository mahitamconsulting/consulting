function extractIndianDigits(raw) {
  let digits = String(raw || '').replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) {
    digits = digits.slice(2);
  }
  if (digits.length > 10 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

export default function PhoneInput({
  value,
  onChange,
  required = true,
  placeholder = '9876543210',
  id,
  name = 'phone',
}) {
  const digits = extractIndianDigits(value);

  const handleChange = (e) => {
    const nextDigits = extractIndianDigits(e.target.value);
    onChange(nextDigits);
  };

  return (
    <div className="mt-phone-wrap">
      <span className="mt-phone-prefix" aria-hidden="true">+91</span>
      <input
        id={id}
        name={name}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        className="input mt-phone-input"
        required={required}
        maxLength={10}
        pattern="[0-9]{10}"
        title="Please enter a 10-digit mobile number"
        placeholder={placeholder}
        value={digits}
        onChange={handleChange}
      />
    </div>
  );
}
