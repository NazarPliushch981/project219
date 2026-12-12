app.post('/api/update-profile', async (req, res) => {
  try {
    const profileData = req.body;

    if (!profileData || typeof profileData !== 'object') {
      return res.status(400).json({ message: 'Некоректні дані профілю' });
    }

    const filePath = path.join(process.cwd(), 'profile.json');
    const dataToSave = {
      ...profileData,
      updatedAt: new Date().toISOString(),
    };

    await fsPromises.writeFile(
      filePath,
      JSON.stringify(dataToSave, null, 2),
      'utf-8',
    );

    res.json({
      message: 'Профіль збережено',
      profile: dataToSave,
    });
  } catch (error) {
    console.error('Помилка збереження профілю:', error);
    res.status(500).json({ message: 'Не вдалося зберегти профіль' });
  }
});
