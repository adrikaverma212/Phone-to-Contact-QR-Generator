// import React, { useState } from 'react';
// import { QRCodeCanvas } from 'qrcode.react';  // Import QRCodeCanvas

// const ContactQRGenerator = () => {
//   const [name, setName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [showQR, setShowQR] = useState(false);

//   // Function to generate vCard data
//   const generateVCard = (name, phone) => {
//     return `
//     BEGIN:VCARD
//     VERSION:3.0
//     FN:${name}
//     TEL:${phone}
//     END:VCARD
//     `;
//   };

//   // Handler for form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (name && phone) {
//       setShowQR(true);
//     }
//   };

//   return (
//     <div style={{ textAlign: 'center', padding: '50px' }}>
//       <h1>Generate QR Code for Contact</h1>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Name: </label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Enter your name"
//             required
//           />
//         </div>
//         <div style={{ marginTop: '10px' }}>
//           <label>Phone: </label>
//           <input
//             type="tel"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//             placeholder="Enter your phone number"
//             required
//           />
//         </div>
//         <button type="submit" style={{ marginTop: '20px' }}>Generate QR Code</button>
//       </form>

//       {showQR && (
//         <div style={{ marginTop: '30px' }}>
//           <h2>Scan to save contact</h2>
//           <QRCodeCanvas value={generateVCard(name, phone)} />  {/* Use QRCodeCanvas */}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ContactQRGenerator;

// import React, { useState, useRef } from 'react';
// import { QRCodeCanvas } from 'qrcode.react';

// const ContactQRGenerator = () => {
//   const [name, setName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [showQR, setShowQR] = useState(false);
//   const qrRef = useRef(null);

//   // Function to generate vCard data
//   const generateVCard = (name, phone) => {
//     return `
//     BEGIN:VCARD
//     VERSION:3.0
//     FN:${name}
//     TEL:${phone}
//     END:VCARD
//     `;
//   };

//   // Handler for form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (name && phone) {
//       setShowQR(true);
//     }
//   };

//   // Handler for sharing QR Code
//   const handleShare = async () => {
//     if (navigator.share) {
//       const qrCanvas = qrRef.current.querySelector('canvas');
//       qrCanvas.toBlob(async (blob) => {
//         const filesArray = [
//           new File([blob], 'contact-qr-code.png', {
//             type: blob.type,
//           }),
//         ];

//         try {
//           await navigator.share({
//             files: filesArray,
//             title: 'Contact QR Code',
//             text: 'Scan this QR code to save my contact.',
//           });
//         } catch (error) {
//           console.error('Error sharing QR code:', error);
//         }
//       });
//     } else {
//       alert('Sharing is not supported on this browser.');
//     }
//   };

//   // Function to download QR code as an image
//   const downloadQRCode = () => {
//     const qrCanvas = qrRef.current.querySelector('canvas');
//     const qrURL = qrCanvas.toDataURL('image/png');
//     const a = document.createElement('a');
//     a.href = qrURL;
//     a.download = 'contact-qr-code.png';
//     a.click();
//   };

//   return (
//     <div style={{ textAlign: 'center', padding: '50px' }}>
//       <h1>Generate QR Code for Contact</h1>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Name: </label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Enter your name"
//             required
//           />
//         </div>
//         <div style={{ marginTop: '10px' }}>
//           <label>Phone: </label>
//           <input
//             type="tel"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//             placeholder="Enter your phone number"
//             required
//           />
//         </div>
//         <button type="submit" style={{ marginTop: '20px' }}>Generate QR Code</button>
//       </form>

//       {showQR && (
//         <div style={{ marginTop: '30px' }}>
//           <h2>Scan to save contact</h2>
//           <div ref={qrRef}>
//             <QRCodeCanvas value={generateVCard(name, phone)} />
//           </div>

//           <div style={{ marginTop: '20px' }}>
//             <button onClick={handleShare} style={{ marginRight: '10px' }}>
//               Share QR Code
//             </button>
//             <button onClick={downloadQRCode}>
//               Download QR Code
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ContactQRGenerator;
// import React, { useState } from 'react';
// import { QRCodeCanvas } from 'qrcode.react';

// const ContactQRGenerator = () => {
//   const [name, setName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [showQR, setShowQR] = useState(false);

//   // Function to generate vCard data
//   const generateVCard = (name, phone) => {
//     return `
//     BEGIN:VCARD
//     VERSION:3.0
//     FN:${name}
//     TEL:${phone}
//     END:VCARD
//     `;
//   };

//   // Handler for form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (name && phone) {
//       setShowQR(true);
//     }
//   };

//   return (
//     <div style={{ textAlign: 'center', padding: '50px' }}>
//       <h1>Generate QR Code for Contact</h1>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Name: </label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Enter your name"
//             required
//           />
//         </div>
//         <div style={{ marginTop: '10px' }}>
//           <label>Phone: </label>
//           <input
//             type="tel"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//             placeholder="Enter your phone number"
//             required
//           />
//         </div>
//         <button type="submit" style={{ marginTop: '20px' }}>Generate QR Code</button>
//       </form>

//       {showQR && (
//         <div style={{ marginTop: '30px' }}>
//           <h2>Scan to save contact</h2>
//           <QRCodeCanvas value={generateVCard(name, phone)} />
//         </div>
//       )}
//     </div>
//   );
// };

// export default ContactQRGenerator;












// import React, { useState } from 'react';
// import { QRCodeCanvas } from 'qrcode.react'; // Ensure using QRCodeCanvas

// const ContactQRGenerator = () => {
//   const [name, setName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [showQR, setShowQR] = useState(false);

//   // Function to generate vCard data in the correct format
//   const generateVCard = (name, phone) => {
//     return `BEGIN:VCARD
// VERSION:3.0
// N:${name};;;
// FN:${name}
// TEL;TYPE=CELL:${phone}
// END:VCARD`;
//   };

//   // Handler for form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (name && phone) {
//       setShowQR(true);
//     }
//   };

//   return (
//     <div style={{ textAlign: 'center', padding: '50px' }}>
//       <h1>Generate QR Code for Contact</h1>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label>Name: </label>
//           <input
//             type="text"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Enter your name"
//             required
//           />
//         </div>
//         <div style={{ marginTop: '10px' }}>
//           <label>Phone: </label>
//           <input
//             type="tel"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//             placeholder="Enter your phone number"
//             required
//           />
//         </div>
//         <button type="submit" style={{ marginTop: '20px' }}>Generate QR Code</button>
//       </form>

//       {showQR && (
//         <div style={{ marginTop: '30px' }}>
//           <h2>Scan to save contact</h2>
//           <QRCodeCanvas value={generateVCard(name, phone)} size={256} />
//         </div>
//       )}
//     </div>
//   );
// };

// export default ContactQRGenerator;



// import React, { useState } from 'react';
// import { QRCodeCanvas } from 'qrcode.react'; // Using QRCodeCanvas

// const ContactQRGenerator = () => {
//   const [name, setName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [showQR, setShowQR] = useState(false);

//   // Function to generate vCard data in the correct format
//   const generateVCard = (name, phone) => {
//     return `BEGIN:VCARD
// VERSION:3.0
// N:${name};;;
// FN:${name}
// TEL;TYPE=CELL:${phone}
// END:VCARD`;
//   };

//   // Handler for form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (name && phone) {
//       setShowQR(true);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h1 style={styles.title}>Contact QR Code Generator</h1>
//         <form onSubmit={handleSubmit} style={styles.form}>
//           <div style={styles.inputGroup}>
//             <label style={styles.label}>Name:</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Enter your name"
//               style={styles.input}
//               required
//             />
//           </div>
//           <div style={styles.inputGroup}>
//             <label style={styles.label}>Phone:</label>
//             <input
//               type="tel"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               placeholder="Enter your phone number"
//               style={styles.input}
//               required
//             />
//           </div>
//           <button type="submit" style={styles.button}>Generate QR Code</button>
//         </form>

//         {showQR && (
//           <div style={styles.qrContainer}>
//             <h2 style={styles.qrTitle}>Scan to save contact</h2>
//             <QRCodeCanvas value={generateVCard(name, phone)} size={256} />
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // Define CSS styles
// const styles = {
//   container: {
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: '100vh',
//     backgroundColor: '#f4f7ff',
//   },
//   card: {
//     backgroundColor: '#ffffff',
//     padding: '30px',
//     borderRadius: '15px',
//     boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.1)',
//     maxWidth: '400px',
//     textAlign: 'center',
//   },
//   title: {
//     color: '#333',
//     fontSize: '24px',
//     fontWeight: 'bold',
//     marginBottom: '20px',
//   },
//   form: {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '15px',
//   },
//   inputGroup: {
//     display: 'flex',
//     flexDirection: 'column',
//     textAlign: 'left',
//   },
//   label: {
//     fontSize: '16px',
//     color: '#555',
//     marginBottom: '5px',
//   },
//   input: {
//     padding: '10px',
//     border: '1px solid #ddd',
//     borderRadius: '8px',
//     fontSize: '16px',
//     outline: 'none',
//     transition: 'border-color 0.3s',
//   },
//   inputFocus: {
//     borderColor: '#007BFF',
//   },
//   button: {
//     padding: '10px 20px',
//     backgroundColor: '#007BFF',
//     color: '#fff',
//     fontSize: '16px',
//     border: 'none',
//     borderRadius: '8px',
//     cursor: 'pointer',
//     transition: 'background-color 0.3s',
//   },
//   buttonHover: {
//     backgroundColor: '#0056b3',
//   },
//   qrContainer: {
//     marginTop: '30px',
//   },
//   qrTitle: {
//     color: '#007BFF',
//     fontSize: '18px',
//     marginBottom: '10px',
//   },
// };

// export default ContactQRGenerator;


// import React, { useState, useRef } from 'react';
// import { QRCodeCanvas } from 'qrcode.react'; // Ensure using QRCodeCanvas

// const ContactQRGenerator = () => {
//   const [name, setName] = useState('');
//   const [phone, setPhone] = useState('');
//   const [showQR, setShowQR] = useState(false);
//   const qrRef = useRef(null); // Reference for the QR code canvas

//   // Function to generate vCard data in the correct format
//   const generateVCard = (name, phone) => {
//     return `BEGIN:VCARD
// VERSION:3.0
// N:${name};;;
// FN:${name}
// TEL;TYPE=CELL:${phone}
// END:VCARD`;
//   };

//   // Handler for form submission
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (name && phone) {
//       setShowQR(true);
//     }
//   };

//   // Function to share the QR code
//   const handleShare = async () => {
//     if (navigator.share && qrRef.current) {
//       const qrCanvas = qrRef.current.querySelector('canvas');
//       qrCanvas.toBlob(async (blob) => {
//         const file = new File([blob], 'contact-qr-code.png', { type: blob.type });
//         try {
//           await navigator.share({
//             files: [file],
//             title: 'Contact QR Code',
//             text: 'Scan this QR code to save my contact!',
//           });
//         } catch (error) {
//           console.error('Error sharing QR code:', error);
//         }
//       });
//     } else {
//       alert('Sharing is not supported on this device.');
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.card}>
//         <h1 style={styles.title}>Contact QR Code Generator</h1>
//         <form onSubmit={handleSubmit} style={styles.form}>
//           <div style={styles.inputGroup}>
//             <label style={styles.label}>Name:</label>
//             <input
//               type="text"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               placeholder="Enter your name"
//               style={styles.input}
//               required
//             />
//           </div>
//           <div style={styles.inputGroup}>
//             <label style={styles.label}>Phone:</label>
//             <input
//               type="tel"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               placeholder="Enter your phone number"
//               style={styles.input}
//               required
//             />
//           </div>
//           <button type="submit" style={styles.button}>Generate QR Code</button>
//         </form>

//         {showQR && (
//           <div style={styles.qrContainer}>
//             <h2 style={styles.qrTitle}>Scan to save contact</h2>
//             <div ref={qrRef}>
//               <QRCodeCanvas value={generateVCard(name, phone)} size={256} />
//             </div>
//             <button onClick={handleShare} style={styles.shareButton}>Share QR Code</button>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// // Define CSS styles
// const styles = {
//   container: {
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     height: '100vh',
//     backgroundColor: '#f4f7ff',
//   },
//   card: {
//     backgroundColor: '#ffffff',
//     padding: '30px',
//     borderRadius: '15px',
//     boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.1)',
//     maxWidth: '400px',
//     textAlign: 'center',
//   },
//   title: {
//     color: '#333',
//     fontSize: '24px',
//     fontWeight: 'bold',
//     marginBottom: '20px',
//   },
//   form: {
//     display: 'flex',
//     flexDirection: 'column',
//     gap: '15px',
//   },
//   inputGroup: {
//     display: 'flex',
//     flexDirection: 'column',
//     textAlign: 'left',
//   },
//   label: {
//     fontSize: '16px',
//     color: '#555',
//     marginBottom: '5px',
//   },
//   input: {
//     padding: '10px',
//     border: '1px solid #ddd',
//     borderRadius: '8px',
//     fontSize: '16px',
//     outline: 'none',
//     transition: 'border-color 0.3s',
//   },
//   inputFocus: {
//     borderColor: '#007BFF',
//   },
//   button: {
//     padding: '10px 20px',
//     backgroundColor: '#007BFF',
//     color: '#fff',
//     fontSize: '16px',
//     border: 'none',
//     borderRadius: '8px',
//     cursor: 'pointer',
//     transition: 'background-color 0.3s',
//   },
//   buttonHover: {
//     backgroundColor: '#0056b3',
//   },
//   qrContainer: {
//     marginTop: '30px',
//   },
//   qrTitle: {
//     color: '#007BFF',
//     fontSize: '18px',
//     marginBottom: '10px',
//   },
//   shareButton: {
//     marginTop: '20px',
//     padding: '10px 20px',
//     backgroundColor: '#28a745',
//     color: '#fff',
//     fontSize: '16px',
//     border: 'none',
//     borderRadius: '8px',
//     cursor: 'pointer',
//     transition: 'background-color 0.3s',
//   },
// };

// export default ContactQRGenerator;




import React, { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react'; // Ensure using QRCodeCanvas

const ContactQRGenerator = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showQR, setShowQR] = useState(false);
  const qrRef = useRef(null); // Reference for the QR code canvas

  // Function to generate vCard data in the correct format
  const generateVCard = (name, phone) => {
    return `BEGIN:VCARD
VERSION:3.0
N:${name};;;
FN:${name}
TEL;TYPE=CELL:${phone}
END:VCARD`;
  };

  // Handler for form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && phone) {
      setShowQR(true);
    }
  };

  // Function to share the QR code
  const handleShare = async () => {
    if (navigator.share && qrRef.current) {
      const qrCanvas = qrRef.current.querySelector('canvas');
      qrCanvas.toBlob(async (blob) => {
        if (blob) {
          const file = new File([blob], 'contact-qr-code.png', { type: blob.type });
          try {
            await navigator.share({
              files: [file],
              title: 'Contact QR Code',
              text: 'Scan this QR code to save my contact!',
            });
          } catch (error) {
            console.error('Error sharing QR code:', error);
            alert('Failed to share the QR code. Please try a different browser or device.');
          }
        } else {
          alert('Failed to generate QR code for sharing.');
        }
      }, 'image/png'); // Ensure it's an image
    } else {
      alert('Sharing is not supported on this device.');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Contact QR Code Generator</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              style={styles.input}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Phone:</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter your phone number"
              style={styles.input}
              required
            />
          </div>
          <button type="submit" style={styles.button}>Generate QR Code</button>
        </form>

        {showQR && (
          <div style={styles.qrContainer}>
            <h2 style={styles.qrTitle}>Scan to save contact</h2>
            <div ref={qrRef}>
              <QRCodeCanvas value={generateVCard(name, phone)} size={256} />
            </div>
            <button onClick={handleShare} style={styles.shareButton}>Share QR Code</button>
          </div>
        )}
      </div>
    </div>
  );
};

// Define CSS styles
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f4f7ff',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '15px',
    boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.1)',
    maxWidth: '400px',
    textAlign: 'center',
  },
  title: {
    color: '#333',
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left',
  },
  label: {
    fontSize: '16px',
    color: '#555',
    marginBottom: '5px',
  },
  input: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    fontSize: '16px',
    outline: 'none',
    transition: 'border-color 0.3s',
  },
  inputFocus: {
    borderColor: '#007BFF',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#007BFF',
    color: '#fff',
    fontSize: '16px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
  buttonHover: {
    backgroundColor: '#0056b3',
  },
  qrContainer: {
    marginTop: '30px',
  },
  qrTitle: {
    color: '#007BFF',
    fontSize: '18px',
    marginBottom: '10px',
  },
  shareButton: {
    marginTop: '20px',
    padding: '10px 20px',
    backgroundColor: '#28a745',
    color: '#fff',
    fontSize: '16px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
};

export default ContactQRGenerator;
