import { useSelector } from "react-redux"
export default function Account(){
    const { _id, username, email } = useSelector((state) => {
        return state.auth.user; 
    }); 
    return (
        <div style={{ maxWidth: '600px', margin: '2rem auto', padding: '2rem' }}>
            <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>Account Information</h1>
            
            <div style={{ 
                backgroundColor: '#f5f5f5', 
                padding: '2rem', 
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ 
                        display: 'block', 
                        fontWeight: 'bold', 
                        marginBottom: '0.5rem',
                        color: '#333'
                    }}>
                        User ID:
                    </label>
                    <div style={{ 
                        padding: '0.75rem', 
                        backgroundColor: '#fff', 
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        color: '#666'
                    }}>
                        { _id }
                    </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ 
                        display: 'block', 
                        fontWeight: 'bold', 
                        marginBottom: '0.5rem',
                        color: '#333'
                    }}>
                        Username:
                    </label>
                    <div style={{ 
                        padding: '0.75rem', 
                        backgroundColor: '#fff', 
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        color: '#666'
                    }}>
                        { username }
                    </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ 
                        display: 'block', 
                        fontWeight: 'bold', 
                        marginBottom: '0.5rem',
                        color: '#333'
                    }}>
                        Email:
                    </label>
                    <div style={{ 
                        padding: '0.75rem', 
                        backgroundColor: '#fff', 
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        color: '#666'
                    }}>
                        { email } 
                    </div>
                </div>
            </div>
        </div>
    )
}