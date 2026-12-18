interface BookingForm {
  name: string;
  phone: string;
  when: Date;
}

interface BookingErrors {
  name?: string;
  phone?: string;
  when?: string;
}

export function validateBooking({ name, phone, when }: BookingForm): BookingErrors {
  const errors: BookingErrors = {};

  if (name.trim().length < 2) {
    errors.name = 'Họ tên phải có ít nhất 2 ký tự.';
  }
  if (!/^0\d{9}$/.test(phone)) {
    errors.phone = 'Số điện thoại phải có 10 chữ số, bắt đầu bằng 0.';
  }
  if (Number.isNaN(when.getTime()) || when.getTime() < Date.now() - 60 * 1000) {
    errors.when = 'Ngày giờ không được ở trong quá khứ.';
  }

  return errors;
}
