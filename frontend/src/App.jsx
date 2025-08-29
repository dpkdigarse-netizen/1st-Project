
import React, { useState } from 'react';
import { Container, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Box, Drawer, List, ListItem, ListItemButton, ListItemText, Toolbar, AppBar, IconButton, TextField, InputAdornment, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem } from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';


const sampleInvoices = [
  {
    sn: 1,
    date: '2025-08-28',
    client: 'Acme Corp',
    gst: '22AAAAA0000A1Z5',
    branch: 'Indore',
    product: 'Risk Audit',
    months: 3,
    billNo: 'FS-001',
    billAmt: 10000,
    cgst: 900,
    sgst: 900,
    totalBillAmt: 11800,
    tds: 200,
    amtAfterTds: 11600,
    status: 'Paid',
    paymentDate: '2025-08-29'
  },
  {
    sn: 2,
    date: '2025-08-25',
    client: 'Beta LLC',
    gst: '22BBBBB0000B1Z6',
    branch: 'Bhopal',
    product: 'Payroll',
    months: 1,
    billNo: 'FS-002',
    billAmt: 8000,
    cgst: 720,
    sgst: 720,
    totalBillAmt: 9440,
    tds: 160,
    amtAfterTds: 9280,
    status: 'Unpaid',
    paymentDate: ''
  }
];


const deepBlue = '#0a2342';
const gold = '#f9b233';
const drawerWidth = 260;

// Sample client list
const clientList = [
  { name: 'Acme Corp', gst: '22AAAAA0000A1Z5' },
  { name: 'Beta LLC', gst: '22BBBBB0000B1Z6' },
  { name: 'Gamma Pvt Ltd', gst: '22CCCCC0000C1Z7' },
];

function App() {
  // Dialog state for Add Invoice
  const [addOpen, setAddOpen] = useState(false);
  const [newInvoice, setNewInvoice] = useState({
    client: '',
    gst: '',
    date: null,
    branch: '',
    product: '',
    invoiceMonth: '',
    invoiceNo: '',
    invoiceAmt: '',
    sgst: '',
    cgst: '',
    totalAmt: '',
  });

  // Month options for Invoice Month
  const monthOptions = [
    'Mar 25', 'Apr 25', 'May 25', 'Jun 25', 'Jul 25', 'Aug 25', 'Sep 25', 'Oct 25', 'Nov 25', 'Dec 25', 'Jan 26', 'Feb 26'
  ];

  // Auto-generate Invoice No. based on last invoice
  const getNextInvoiceNo = () => {
    if (!sampleInvoices.length) return 'FS-001';
    const last = sampleInvoices[sampleInvoices.length - 1].billNo;
    const num = parseInt(last.split('-')[1] || '0', 10) + 1;
    return `FS-${num.toString().padStart(3, '0')}`;
  };

  // Handle client selection and auto-fill GST
  const handleClientChange = (e) => {
    const clientName = e.target.value;
    const client = clientList.find(c => c.name === clientName);
    setNewInvoice(inv => ({
      ...inv,
      client: clientName,
      gst: client ? client.gst : '',
      invoiceNo: getNextInvoiceNo()
    }));
  };
  // Handle Invoice Amount change and auto-calculate SGST, CGST, Total
  const handleInvoiceAmtChange = (e) => {
    const amt = parseFloat(e.target.value) || 0;
    const sgst = +(amt * 0.09).toFixed(2);
    const cgst = +(amt * 0.09).toFixed(2);
    const total = +(amt + sgst + cgst).toFixed(2);
    setNewInvoice(inv => ({ ...inv, invoiceAmt: e.target.value, sgst, cgst, totalAmt: total }));
  };

  // Handle date change
  const handleDateChange = (date) => {
    setNewInvoice(inv => ({ ...inv, date }));
  };

  // Handle open/close
  const openAddDialog = () => setAddOpen(true);
  const closeAddDialog = () => {
    setAddOpen(false);
    setNewInvoice({ client: '', gst: '', date: null });
  };
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = [
    { text: 'Client Invoice', icon: <ReceiptLongIcon /> },
    { text: 'Field Verification Partner Invoice', icon: <FactCheckIcon /> },
    { text: 'Bank Verification Partner Invoice', icon: <AccountBalanceIcon /> },
  ];

  const [selectedNav, setSelectedNav] = useState('Client Invoice');

  const drawer = (
    <Box sx={{ height: '100%', background: deepBlue, color: gold, pt: 2 }}>
      <Typography variant="h6" align="center" sx={{ mb: 2, fontWeight: 700, letterSpacing: 1, fontSize: 18 }}>
        Finsafe Corporate Service
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              selected={selectedNav === item.text}
              onClick={() => setSelectedNav(item.text)}
              sx={{
                pl: 4,
                py: 2,
                borderRadius: 2,
                m: 1,
                transition: 'background 0.2s, color 0.2s',
                background: selectedNav === item.text ? gold : 'inherit',
                color: selectedNav === item.text ? deepBlue : gold,
                '&:hover': { background: gold, color: deepBlue },
                display: 'flex',
                alignItems: 'center',
                gap: 2
              }}
            >
              {item.icon}
              <ListItemText primary={item.text} primaryTypographyProps={{ fontWeight: 600, fontSize: 15 }} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ minHeight: '100vh', minWidth: '100vw', background: '#f5f7fa', display: 'flex', flexDirection: 'column' }}>
      {/* AppBar for mobile menu */}
      <AppBar position="fixed" sx={{ display: { sm: 'none' }, background: deepBlue }}>
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={() => setMobileOpen(!mobileOpen)}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ color: gold, fontWeight: 700, flexGrow: 1 }}>
            Finsafe
          </Typography>
        </Toolbar>
      </AppBar>
  <Box sx={{ display: 'flex', flex: 1, pt: { xs: 7, sm: 0 }, minHeight: '100vh', width: '100%', overflow: 'hidden' }}>
        {/* Side Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
              background: deepBlue,
              color: gold,
              borderTopRightRadius: 20,
              borderBottomRightRadius: 20,
            },
          }}
          open
        >
          {drawer}
        </Drawer>
        {/* Mobile Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              width: drawerWidth,
              boxSizing: 'border-box',
              background: deepBlue,
              color: gold,
              borderTopRightRadius: 20,
              borderBottomRightRadius: 20,
            },
          }}
        >
          {drawer}
        </Drawer>
        {/* Main Content */}
  <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh', minWidth: 0, width: '100%', ml: { sm: `${drawerWidth}px` }, overflow: 'auto' }}>
          {/* Removed header and subheading as requested */}
          {/* Main content area is now empty. Add your new content here if needed. */}
          <Box sx={{ flex: 1, display: 'block', width: '100%', background: '#f5f7fa', minHeight: '100%', pt: { xs: 3, sm: 5 } }}>
            <Box sx={{ maxWidth: { xs: '100vw', sm: '95vw', md: '80vw' }, width: 'auto', background: '#fff', borderRadius: '20px', boxShadow: '0 8px 32px 0 rgba(10,35,66,0.10)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', px: { xs: 1, sm: 2, md: 3 }, py: 2.5, ml: { xs: 0.5, sm: 1.5, md: 2 } }}>
              {selectedNav === 'Client Invoice' && (
                <Box sx={{ width: '100%' }}>
                  <Box sx={{ borderBottom: `2px solid ${deepBlue}`, pb: 1, mb: 2 }}>
                    <Typography variant="h4" sx={{ color: deepBlue, fontWeight: 700, letterSpacing: 1, mb: 0, fontSize: { xs: 22, sm: 24, md: 26 } }}>
                      Client Invoice
                    </Typography>
                    <Typography sx={{ color: deepBlue, fontSize: 14, mt: 0.5 }}>
                      This is the Client Invoice page. Add your invoice table or form here.
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2, mb: 2, mt: 1 }}>
                    <TextField
                      size="small"
                      placeholder="Search..."
                      variant="outlined"
                      sx={{ background: '#f5f7fa', borderRadius: 2, minWidth: 180 }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon sx={{ color: deepBlue }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                    <Button
                      variant="contained"
                      sx={{ background: gold, color: deepBlue, fontWeight: 700, borderRadius: 2, px: 3, boxShadow: '0 2px 8px 0 rgba(249,178,51,0.10)', '&:hover': { background: '#ffd700' } }}
                      onClick={openAddDialog}
                    >
                      Add
                    </Button>
      {/* Add Invoice Dialog */}
  <Dialog open={addOpen} onClose={closeAddDialog} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: '20px' } }}>
        <DialogTitle sx={{ color: deepBlue, fontWeight: 700 }}>Add New Invoice</DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <TextField
            select
            label="Client Name"
            value={newInvoice.client}
            onChange={handleClientChange}
            fullWidth
            margin="normal"
            sx={{ mb: 2 }}
          >
            {clientList.map((client) => (
              <MenuItem key={client.name} value={client.name}>{client.name}</MenuItem>
            ))}
          </TextField>
          <TextField
            label="GST No."
            value={newInvoice.gst}
            fullWidth
            margin="normal"
            sx={{ mb: 2 }}
            InputProps={{ readOnly: true }}
          />
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DatePicker
              label="Date"
              value={newInvoice.date}
              onChange={handleDateChange}
              renderInput={(params) => <TextField {...params} fullWidth margin="normal" sx={{ mb: 2 }} />}
            />
          </LocalizationProvider>
          <TextField
            label="Branch"
            value={newInvoice.branch}
            onChange={e => setNewInvoice(inv => ({ ...inv, branch: e.target.value }))}
            fullWidth
            margin="normal"
            sx={{ mb: 2 }}
          />
          <TextField
            label="Product"
            value={newInvoice.product}
            onChange={e => setNewInvoice(inv => ({ ...inv, product: e.target.value }))}
            fullWidth
            margin="normal"
            sx={{ mb: 2 }}
          />
          <TextField
            select
            label="Invoice Month"
            value={newInvoice.invoiceMonth}
            onChange={e => setNewInvoice(inv => ({ ...inv, invoiceMonth: e.target.value }))}
            fullWidth
            margin="normal"
            sx={{ mb: 2 }}
          >
            {monthOptions.map(month => (
              <MenuItem key={month} value={month}>{month}</MenuItem>
            ))}
          </TextField>
          <TextField
            label="Invoice No."
            value={newInvoice.invoiceNo}
            fullWidth
            margin="normal"
            sx={{ mb: 2 }}
            InputProps={{ readOnly: true }}
          />
          <TextField
            label="Invoice Amount Without GST"
            type="number"
            value={newInvoice.invoiceAmt}
            onChange={handleInvoiceAmtChange}
            fullWidth
            margin="normal"
            sx={{ mb: 2 }}
          />
          <TextField
            label="SGST (9%)"
            value={newInvoice.sgst}
            fullWidth
            margin="normal"
            sx={{ mb: 2 }}
            InputProps={{ readOnly: true }}
          />
          <TextField
            label="CGST (9%)"
            value={newInvoice.cgst}
            fullWidth
            margin="normal"
            sx={{ mb: 2 }}
            InputProps={{ readOnly: true }}
          />
          <TextField
            label="Total Invoice Amount"
            value={newInvoice.totalAmt}
            fullWidth
            margin="normal"
            sx={{ mb: 2 }}
            InputProps={{ readOnly: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={closeAddDialog} sx={{ color: deepBlue }}>Cancel</Button>
          <Button variant="contained" sx={{ background: gold, color: deepBlue, fontWeight: 700 }} onClick={closeAddDialog}>Add</Button>
        </DialogActions>
      </Dialog>
                  </Box>
                  {/* Add your invoice table or form below this header and controls */}
                </Box>
              )}
              {selectedNav === 'Field Verification Partner Invoice' && (
                <Box sx={{ width: '100%' }}>
                  <Box sx={{ borderBottom: `2px solid ${deepBlue}`, pb: 1, mb: 2 }}>
                    <Typography variant="h4" sx={{ color: deepBlue, fontWeight: 700, letterSpacing: 1, mb: 0, fontSize: { xs: 22, sm: 24, md: 26 } }}>
                      Field Verification Partner Invoice
                    </Typography>
                    <Typography sx={{ color: deepBlue, fontSize: 14, mt: 0.5 }}>
                      This is the Field Verification Partner Invoice page. Add your content here.
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2, mb: 2, mt: 1 }}>
                    <TextField
                      size="small"
                      placeholder="Search..."
                      variant="outlined"
                      sx={{ background: '#f5f7fa', borderRadius: 2, minWidth: 180 }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon sx={{ color: deepBlue }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                    <Button
                      variant="contained"
                      sx={{ background: gold, color: deepBlue, fontWeight: 700, borderRadius: 2, px: 3, boxShadow: '0 2px 8px 0 rgba(249,178,51,0.10)', '&:hover': { background: '#ffd700' } }}
                    >
                      Add
                    </Button>
                  </Box>
                  {/* Add your content below this header and controls */}
                </Box>
              )}
              {selectedNav === 'Bank Verification Partner Invoice' && (
                <Box sx={{ width: '100%' }}>
                  <Box sx={{ borderBottom: `2px solid ${deepBlue}`, pb: 1, mb: 2 }}>
                    <Typography variant="h4" sx={{ color: deepBlue, fontWeight: 700, letterSpacing: 1, mb: 0, fontSize: { xs: 22, sm: 24, md: 26 } }}>
                      Bank Verification Partner Invoice
                    </Typography>
                    <Typography sx={{ color: deepBlue, fontSize: 14, mt: 0.5 }}>
                      This is the Bank Verification Partner Invoice page. Add your content here.
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2, mb: 2, mt: 1 }}>
                    <TextField
                      size="small"
                      placeholder="Search..."
                      variant="outlined"
                      sx={{ background: '#f5f7fa', borderRadius: 2, minWidth: 180 }}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon sx={{ color: deepBlue }} />
                          </InputAdornment>
                        ),
                      }}
                    />
                    <Button
                      variant="contained"
                      sx={{ background: gold, color: deepBlue, fontWeight: 700, borderRadius: 2, px: 3, boxShadow: '0 2px 8px 0 rgba(249,178,51,0.10)', '&:hover': { background: '#ffd700' } }}
                    >
                      Add
                    </Button>
                  </Box>
                  {/* Add your content below this header and controls */}
                </Box>
              )}
              {selectedNav !== 'Client Invoice' && selectedNav !== 'Field Verification Partner Invoice' && selectedNav !== 'Bank Verification Partner Invoice' && (
                <>
                  <Typography variant="h4" sx={{ color: deepBlue, fontWeight: 700, letterSpacing: 1 }}>
                    Welcome to Finsafe Corporate Service
                  </Typography>
                  <Typography sx={{ color: deepBlue, mt: 2 }}>
                    Select an option from the navigation panel to get started.
                  </Typography>
                </>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default App;
