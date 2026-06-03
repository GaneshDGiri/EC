exports.updateUserProfile = async (req, res) => {
  try {
    const { name, mobile, addresses } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, mobile, addresses },
      { new: true }
    ).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error updating profile' });
  }
};