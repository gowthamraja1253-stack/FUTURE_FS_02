import Lead from '../models/Lead.js';

// @desc    Get all leads
// @route   GET /api/leads
// @access  Private
export const getLeads = async (req, res) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.page) || 1;
    
    const status = req.query.status;
    const search = req.query.search;
    
    let query = {};
    if (status && status !== 'All') {
      query.status = status;
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }

    const count = await Lead.countDocuments(query);
    const leads = await Lead.find(query)
      .sort({ createdAt: -1 })
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({ leads, page, pages: Math.ceil(count / pageSize), total: count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single lead
// @route   GET /api/leads/:id
// @access  Private
export const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (lead) {
      res.json(lead);
    } else {
      res.status(404).json({ message: 'Lead not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new lead
// @route   POST /api/leads
// @access  Public (Contact Form uses this)
export const createLead = async (req, res) => {
  try {
    const { name, email, phone, company, message, source } = req.body;
    const lead = new Lead({
      name,
      email,
      phone,
      company,
      message,
      source: source || 'Contact Form'
    });
    const createdLead = await lead.save();
    res.status(201).json(createdLead);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update lead (including status)
// @route   PUT /api/leads/:id
// @access  Private
export const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (lead) {
      lead.name = req.body.name || lead.name;
      lead.email = req.body.email || lead.email;
      lead.phone = req.body.phone || lead.phone;
      lead.company = req.body.company || lead.company;
      lead.status = req.body.status || lead.status;
      
      const updatedLead = await lead.save();
      res.json(updatedLead);
    } else {
      res.status(404).json({ message: 'Lead not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete lead
// @route   DELETE /api/leads/:id
// @access  Private
export const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (lead) {
      await lead.deleteOne();
      res.json({ message: 'Lead removed' });
    } else {
      res.status(404).json({ message: 'Lead not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add note to lead
// @route   POST /api/leads/:id/notes
// @access  Private
export const addNoteToLead = async (req, res) => {
  try {
    const { text } = req.body;
    const lead = await Lead.findById(req.params.id);
    if (lead) {
      const note = {
        text,
        date: Date.now()
      };
      lead.notes.push(note);
      await lead.save();
      res.status(201).json({ message: 'Note added', lead });
    } else {
      res.status(404).json({ message: 'Lead not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get dashboard analytics
// @route   GET /api/leads/analytics
// @access  Private
export const getAnalytics = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();
    const newLeads = await Lead.countDocuments({ status: 'New' });
    const convertedLeads = await Lead.countDocuments({ status: 'Converted' });
    const closedLeads = await Lead.countDocuments({ status: 'Closed' });
    const contactedLeads = await Lead.countDocuments({ status: 'Contacted' });
    const qualifiedLeads = await Lead.countDocuments({ status: 'Qualified' });
    
    let conversionRate = 0;
    if (totalLeads > 0) {
      conversionRate = ((convertedLeads / totalLeads) * 100).toFixed(1);
    }
    
    // Get recent leads for the table
    const recentLeads = await Lead.find().sort({ createdAt: -1 }).limit(5);

    res.json({
      totalLeads,
      newLeads,
      convertedLeads,
      closedLeads,
      contactedLeads,
      qualifiedLeads,
      conversionRate,
      recentLeads
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
