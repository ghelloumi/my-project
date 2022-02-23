const mongoose = require("mongoose");

const TranslationSchema = new mongoose.Schema({
  translationName: {
    type: String,
    required: true,
    unique: true,
  },
  locale: {
    type: String,
    required: true,
  },
  translations: [
    {
      sectionName: {
        type: String,
        required: true,
      },
      translationKeys: [
        {
          key: {
            type: String,
            required: true,
          },
          value: {
            type: String,
            required: true,
          },
          description: {
            type: String,
          },
        },
      ],
    },
  ],
});

const Translation = mongoose.model("Translation", TranslationSchema);

module.exports.translationModel = Translation;
