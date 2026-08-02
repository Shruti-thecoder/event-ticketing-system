import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Html5Qrcode } from 'html5-qrcode';

function Scanner() {
    const [ticketId, setTicketId] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [scanning, setScanning] = useState(false);
    const scannerRef = useRef(null);

    useEffect(() => {
        return () => {
            if (scannerRef.current) {
                scannerRef.current.stop().catch(() => { });
            }
        };
    }, []);

    const startScanner = async () => {
        setScanning(true);
        const html5QrCode = new Html5Qrcode('qr-reader');
        scannerRef.current = html5QrCode;

        try {
            await html5QrCode.start(
                { facingMode: 'environment' },
                { fps: 10, qrbox: { width: 250, height: 250 } },
                async (decodedText) => {
                    await html5QrCode.stop();
                    setScanning(false);
                    try {
                        const parsed = JSON.parse(decodedText);
                        setTicketId(parsed.ticketId);
                        await verifyTicket(parsed.ticketId);
                    } catch {
                        toast.error('Invalid QR Code');
                    }
                },
                () => { }
            );
        } catch (err) {
            toast.error('Camera not available');
            setScanning(false);
        }
    };

    const stopScanner = async () => {
        if (scannerRef.current) {
            await scannerRef.current.stop().catch(() => { });
        }
        setScanning(false);
    };

    const verifyTicket = async (id) => {
        const tid = id || ticketId;
        if (!tid) return toast.error('Enter a ticket ID');
        setLoading(true);
        try {
            const res = await axios.post('https://event-ticketing-system-d1pg.onrender.com/api/tickets/verify', { ticketId: tid });
            setResult({ success: true, data: res.data });
            toast.success('Check-in successful!');
        } catch (err) {
            setResult({ success: false, message: err.response?.data?.message || 'Invalid ticket' });
            toast.error(err.response?.data?.message || 'Invalid ticket');
        }
        setLoading(false);
    };

    return (
        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
            <div className="card">
                <h2 style={{ marginBottom: '20px', color: '#1a1a2e' }}>🔍 Ticket Scanner</h2>

                {/* Camera Scanner */}
                <div id="qr-reader" style={{ width: '100%', marginBottom: '16px' }}></div>

                {!scanning ? (
                    <button
                        onClick={startScanner}
                        style={{ background: '#1a1a2e', color: 'white', width: '100%', marginBottom: '16px' }}
                    >
                        📷 Start Camera Scanner
                    </button>
                ) : (
                    <button
                        onClick={stopScanner}
                        style={{ background: '#e94560', color: 'white', width: '100%', marginBottom: '16px' }}
                    >
                        ⏹ Stop Scanner
                    </button>
                )}

                <div style={{ textAlign: 'center', margin: '10px 0', color: '#666' }}>— OR enter manually —</div>

                {/* Manual Input */}
                <label>Ticket ID:</label>
                <input
                    type="text"
                    placeholder="Paste ticket ID here"
                    value={ticketId}
                    onChange={e => setTicketId(e.target.value)}
                />
                <button
                    onClick={() => verifyTicket()}
                    style={{ background: '#1a1a2e', color: 'white', width: '100%' }}
                    disabled={loading}
                >
                    {loading ? 'Verifying...' : 'Verify Ticket'}
                </button>

                {/* Result */}
                {result && (
                    <div style={{
                        marginTop: '20px',
                        padding: '16px',
                        borderRadius: '8px',
                        background: result.success ? '#d4edda' : '#f8d7da',
                        color: result.success ? '#155724' : '#721c24'
                    }}>
                        {result.success ? (
                            <div>
                                <h3>✅ Valid Ticket!</h3>
                                <p>Name: {result.data.ticket.buyerName}</p>
                                <p>Email: {result.data.ticket.buyerEmail}</p>
                                <p>Type: {result.data.ticket.ticketType}</p>
                                <p>Status: Checked In ✅</p>
                            </div>
                        ) : (
                            <h3>❌ {result.message}</h3>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Scanner;