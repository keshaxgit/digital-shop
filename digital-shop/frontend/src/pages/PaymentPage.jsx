import { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { ordersAPI } from '../services/api';
import { formatPrice } from '../utils/formatPrice';
import './PaymentPage.css';

const PaymentPage = () => {
  const { user } = useContext(AuthContext);
  const { total, fetchCart } = useContext(CartContext);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, '').substring(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, '').substring(0, 4);
    if (digits.length >= 3) return digits.substring(0, 2) + '/' + digits.substring(2);
    return digits;
  };

  // Алгоритм Луна для проверки номера карты
  const luhnCheck = (digits) => {
    let sum = 0;
    let alternate = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let n = parseInt(digits[i], 10);
      if (alternate) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      sum += n;
      alternate = !alternate;
    }
    return sum % 10 === 0;
  };

  // Определение платёжной системы
  const getCardType = (digits) => {
    if (/^4/.test(digits)) return 'VISA';
    if (/^5[1-5]/.test(digits)) return 'MASTERCARD';
    if (/^2[2-7]/.test(digits)) return 'MASTERCARD';
    if (/^220[0-4]/.test(digits)) return 'MIR';
    return null;
  };

  const validate = () => {
    const newErrors = {};
    const cleanCard = cardNumber.replace(/\s/g, '');

    // Номер карты
    if (cleanCard.length === 0) {
      newErrors.cardNumber = 'Enter card number';
    } else if (cleanCard.length < 16) {
      newErrors.cardNumber = `Enter ${16 - cleanCard.length} more digits`;
    } else if (!luhnCheck(cleanCard)) {
      newErrors.cardNumber = 'Invalid card number';
    } else if (!getCardType(cleanCard)) {
      newErrors.cardNumber = 'Unsupported card type';
    }

    // Срок действия
    if (expiry.length === 0) {
      newErrors.expiry = 'Enter expiry date';
    } else if (expiry.length < 5) {
      newErrors.expiry = 'Enter full date MM/YY';
    } else {
      const month = parseInt(expiry.substring(0, 2), 10);
      const year = parseInt('20' + expiry.substring(3, 5), 10);
      if (month < 1 || month > 12) {
        newErrors.expiry = 'Invalid month';
      } else {
        const now = new Date();
        const expiryDate = new Date(year, month, 0);
        if (expiryDate < now) {
          newErrors.expiry = 'Card expired';
        }
      }
    }

    // CVV
    if (cvv.length === 0) {
      newErrors.cvv = 'Enter CVV';
    } else if (cvv.length < 3) {
      newErrors.cvv = 'Enter 3 digits';
    }

    // Имя держателя
    if (!cardHolder.trim()) {
      newErrors.cardHolder = 'Enter card holder name';
    } else if (cardHolder.trim().length < 3) {
      newErrors.cardHolder = 'Name too short';
    } else if (/[^A-Za-z\s]/.test(cardHolder.trim())) {
      newErrors.cardHolder = 'Only Latin letters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePay = async () => {
    if (!validate()) return;

    setLoading(true);
    const cleanCard = cardNumber.replace(/\s/g, '');

    setTimeout(async () => {
      try {
        const orderResponse = await ordersAPI.create();
        await fetchCart();

        try {
          await fetch('http://localhost:3001/api/orders/send-receipt', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': 'Bearer ' + localStorage.getItem('token')
            },
            body: JSON.stringify({
              total: total,
              cardLast4: cleanCard.slice(-4),
              orderId: orderResponse.data.order.id
            })
          });
        } catch (e) {
          console.log('Email error:', e);
        }

        setStatus('success');
      } catch (error) {
        setStatus('error');
      } finally {
        setLoading(false);
      }
    }, 2000);
  };

  if (status === 'success') {
    return (
      <div className="payment-page">
        <div className="payment-result payment-success">
          <div className="payment-result-icon">OK</div>
          <h2>PAYMENT SUCCESSFUL</h2>
          <p>Amount: {formatPrice(total)} RUB</p>
          <p className="payment-result-hint">Receipt sent to {user?.email}</p>
          <button className="payment-back-btn" onClick={() => navigate('/profile')}>
            Go to orders
          </button>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="payment-page">
        <div className="payment-result payment-error">
          <div className="payment-result-icon">ERR</div>
          <h2>PAYMENT FAILED</h2>
          <p>Bank declined transaction</p>
          <button className="payment-back-btn" onClick={() => setStatus(null)}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  const cardType = getCardType(cardNumber.replace(/\s/g, ''));

  return (
    <div className="payment-page">
      <div className="payment-card">
        <div className="payment-header">
          <span className="payment-logo">SBER</span>
          <div className="payment-header-right">
            {cardType && <span className="payment-card-type">{cardType}</span>}
            <span className="payment-title">Оплата Картой</span>
          </div>
        </div>

        <div className="payment-amount-row">
          <span>Сумма:</span>
          <span className="payment-amount">{formatPrice(total)} RUB</span>
        </div>

        <div className="payment-field">
          <label className="payment-label">Номер карты</label>
          <input
            type="text"
            className={`payment-input ${errors.cardNumber ? 'payment-input-error' : ''}`}
            value={cardNumber}
            onChange={(e) => {
              setCardNumber(formatCardNumber(e.target.value));
              setErrors({ ...errors, cardNumber: '' });
            }}
            placeholder="0000 0000 0000 0000"
            maxLength={19}
          />
          {errors.cardNumber && <span className="payment-field-error">{errors.cardNumber}</span>}
        </div>

        <div className="payment-row">
          <div className="payment-field payment-field-half">
            <label className="payment-label">Срок</label>
            <input
              type="text"
              className={`payment-input ${errors.expiry ? 'payment-input-error' : ''}`}
              value={expiry}
              onChange={(e) => {
                setExpiry(formatExpiry(e.target.value));
                setErrors({ ...errors, expiry: '' });
              }}
              placeholder="MM/YY"
              maxLength={5}
            />
            {errors.expiry && <span className="payment-field-error">{errors.expiry}</span>}
          </div>
          <div className="payment-field payment-field-half">
            <label className="payment-label">CVV</label>
            <input
              type="text"
              className={`payment-input ${errors.cvv ? 'payment-input-error' : ''}`}
              value={cvv}
              onChange={(e) => {
                setCvv(e.target.value.replace(/\D/g, '').substring(0, 3));
                setErrors({ ...errors, cvv: '' });
              }}
              placeholder="***"
              maxLength={3}
            />
            {errors.cvv && <span className="payment-field-error">{errors.cvv}</span>}
          </div>
        </div>

        <div className="payment-field">
          <label className="payment-label">Владелец Карты</label>
          <input
            type="text"
            className={`payment-input ${errors.cardHolder ? 'payment-input-error' : ''}`}
            value={cardHolder}
            onChange={(e) => {
              setCardHolder(e.target.value.toUpperCase());
              setErrors({ ...errors, cardHolder: '' });
            }}
            placeholder="IVAN IVANOV"
          />
          {errors.cardHolder && <span className="payment-field-error">{errors.cardHolder}</span>}
        </div>

        <button
          className="payment-submit"
          onClick={handlePay}
          disabled={loading}
        >
          {loading ? 'PROCESSING...' : `Оплата ${formatPrice(total)} RUB`}
        </button>

        <button className="payment-cancel" onClick={() => navigate('/cart')}>
          Отмена
        </button>
      </div>
    </div>
  );
};

export default PaymentPage;