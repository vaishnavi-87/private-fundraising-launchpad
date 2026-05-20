import express from 'express';
import Project from '../models/Project.js'; // Ensure path points correctly to your model file
const router = express.Router();

// ... (keep your existing router.get or router.post routes as they are) ...

// 🎯 FIXES THE 404: Directly catches the PATCH request from the frontend api.js
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, isApprovedByAdmin } = req.body;

    // Updates the record inside your live MongoDB database
    const updatedProject = await Project.findByIdAndUpdate(
      id,
      { status, isApprovedByAdmin },
      { new: true, runValidators: true }
    );

    if (!updatedProject) {
      return res.status(404).json({ message: "Project record not found in database cluster." });
    }

    res.status(200).json(updatedProject);
  } catch (error) {
    console.error("Approval route error:", error);
    res.status(500).json({ message: error.message });
  }
});

export default router;