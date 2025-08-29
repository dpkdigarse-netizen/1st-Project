
import React, { useState } from 'react';
import { Container, Typography, Box, Button, Grid, Paper, Input, Alert, CircularProgress } from '@mui/material';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [mergeFiles, setMergeFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Handle file upload for conversion
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError('');
    setSuccess('');
  };

  // Handle multiple files for merging
  const handleMergeFilesChange = (e) => {
    setMergeFiles(Array.from(e.target.files));
    setError('');
    setSuccess('');
  };

  // Word to PDF
  const handleWordToPdf = async () => {
    if (!file) return setError('Please select a Word file');
    setLoading(true);
    setError('');
    setSuccess('');
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post('http://localhost:5001/convert/word-to-pdf', formData, {
        responseType: 'blob',
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'converted.pdf');
      document.body.appendChild(link);
      link.click();
      setSuccess('Word file converted to PDF!');
    } catch (err) {
      setError('Conversion failed.');
    }
    setLoading(false);
  };

  // PDF to Word
  const handlePdfToWord = async () => {
    if (!file) return setError('Please select a PDF file');
    setLoading(true);
    setError('');
    setSuccess('');
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await axios.post('http://localhost:5001/convert/pdf-to-word', formData, {
        responseType: 'blob',
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (res.data.type === 'application/json') {
        setError('PDF to Word conversion is not implemented.');
      } else {
        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'converted.docx');
        document.body.appendChild(link);
        link.click();
        setSuccess('PDF file converted to Word!');
      }
    } catch (err) {
      setError('Conversion failed.');
    }
    setLoading(false);
  };

  // Merge PDFs
  const handleMergePdf = async () => {
    if (!mergeFiles.length || mergeFiles.length < 2) return setError('Select at least two PDF files');
    setLoading(true);
    setError('');
    setSuccess('');
    const formData = new FormData();
    mergeFiles.forEach(f => formData.append('files', f));
    try {
      const res = await axios.post('http://localhost:5001/merge/pdf', formData, {
        responseType: 'blob',
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'merged.pdf');
      document.body.appendChild(link);
      link.click();
      setSuccess('PDFs merged successfully!');
    } catch (err) {
      setError('Merging failed.');
    }
    setLoading(false);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4, mb: 4 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Word & PDF Converter & Merger
        </Typography>
        <Typography align="center" color="text.secondary" gutterBottom>
          Upload your files to convert or merge. All processing is done securely on your server.
        </Typography>
      </Paper>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6">Convert Word to PDF</Typography>
            <Input type="file" inputProps={{ accept: '.docx' }} onChange={handleFileChange} fullWidth sx={{ my: 2 }} />
            <Button variant="contained" onClick={handleWordToPdf} disabled={loading} fullWidth>Convert</Button>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6">Convert PDF to Word</Typography>
            <Input type="file" inputProps={{ accept: '.pdf' }} onChange={handleFileChange} fullWidth sx={{ my: 2 }} />
            <Button variant="contained" onClick={handlePdfToWord} disabled={loading} fullWidth>Convert</Button>
          </Paper>
        </Grid>
        <Grid item xs={12}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6">Merge PDFs</Typography>
            <Input type="file" inputProps={{ accept: '.pdf', multiple: true }} onChange={handleMergeFilesChange} fullWidth sx={{ my: 2 }} />
            <Button variant="contained" onClick={handleMergePdf} disabled={loading} fullWidth>Merge</Button>
          </Paper>
        </Grid>
      </Grid>
      <Box sx={{ mt: 4 }}>
        {loading && <CircularProgress />}
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mt: 2 }}>{success}</Alert>}
      </Box>
    </Container>
  );
}

export default App;
