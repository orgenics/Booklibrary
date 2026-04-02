import React, { useState } from 'react';

function EditBookModal({ book, onClose, onUpdate }) {
    const [formData, setFormData] = useState({ ...book });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onUpdate(formData);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="editor">
                    {/* BOOK PREVIEW */}
                    <div className="preview">
                        <img src={formData.Image || book.Image} alt="Book Cover" />
                        <h2>{formData.Booktitle}</h2>
                        <p>by {formData.Authorname}</p>
                    </div>

                    {/* FORM */}
                    <div className="form-area">
                        <h1>Edit Book</h1>
                        <span>Update book information carefully</span>

                        <form className="form" onSubmit={handleSubmit}>
                            <div>
                                <label>Book Title</label>
                                <input name="Booktitle" value={formData.Booktitle} onChange={handleInputChange} required />
                            </div>

                            <div>
                                <label>Author Name</label>
                                <input name="Authorname" value={formData.Authorname} onChange={handleInputChange} required />
                            </div>

                            <div className="full">
                                <label>Description</label>
                                <input name="Desc" value={formData.Desc} onChange={handleInputChange} required />
                            </div>

                            <div className="full">
                                <label>Book Image URL</label>
                                <input type="url" name="Image" value={formData.Image} onChange={handleInputChange} required />
                            </div>

                            <div>
                                <label>Language</label>
                                <select name="Language" value={formData.Language} onChange={handleInputChange} required>
                                    <option value="English">English</option>
                                    <option value="Hindi">Hindi</option>
                                    <option value="Gujarati">Gujarati</option>
                                </select>
                            </div>

                            <div>
                                <label>Price (₹)</label>
                                <input type="number" name="Price" value={formData.Price} onChange={handleInputChange} required />
                            </div>

                            <button type="submit" className="update-btn">Save Changes</button>
                            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EditBookModal;
