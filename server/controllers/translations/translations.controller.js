const express = require("express");
const { translationModel } = require("./translation.model");

const router = express.Router();

router.get("/get_translations", async (request, response) => {
  try {
    const { translationName } = request.query;
    const translations = await translationModel.find(
      request.query.translationName ? { translationName } : {}
    );
    response.status(200).send(translations);
  } catch (error) {
    response.status(500).send(error);
  }
});

router.post("/add_translation", async (request, response) => {
  const translation = new translationModel(request.body);

  try {
    await translationModel.save();
    response.status(201).send(translation);
  } catch (error) {
    response.status(500).send(error);
  }
});

router.post("/add_translation_key", async (request, response) => {
  const { translationName, section, key, value, description } = request.body;

  const errorMessage = `Key ${key} already exists in ${section} translations for ${translationName}`;
  const errorMessage2 = `Translation section ${section} don't exist`;
  try {
    const translation = await translationModel.findOne({
      translationName,
      translations: {
        $elemMatch: {
          sectionName: section,
          "translationKeys.key": key,
        },
      },
    });

    if (translation) {
      response.status(422).send({
        errorMessage,
      });
    } else {
      // the update
      const newTranslationKey = {
        key,
        value,
        description,
      };

      translationModel.updateOne(
        { translationName, "translations.sectionName": section },
        {
          $push: { "translations.$.translationKeys": newTranslationKey },
        },
        async (err, doc) => {
          if (doc.modifiedCount) {
            try {
              const res = await translationModel.findOne({
                translationName,
                "translations.sectionName": section,
              });

              response.status(201).send(res);
            } catch (error) {
              response.status(500).send(error);
            }
          } else {
            response.status(404).send(errorMessage2);
          }
        }
      );
    }
  } catch (error) {
    response.status(500).send(error);
  }
});

router.delete("/remove_translation_key", async (request, response) => {
  const { translationName, section, key } = request.body;
  const errorMessage = `Key ${key} do not exist in ${section} translations for ${translationName}`;

  try {
    translationModel.updateOne(
      { translationName, "translations.sectionName": section },
      {
        $pull: { "translations.$.translationKeys": { key } },
      },
      async (err, doc) => {
        if (doc.modifiedCount) {
          try {
            const res = await translationModel.findOne({
              translationName,
              "translations.sectionName": section,
            });

            response.status(200).send(res);
          } catch (error) {
            response.status(500).send(error);
          }
        } else {
          response.status(404).send(errorMessage);
        }
      }
    );
  } catch (error) {
    response.status(500).send(error);
  }
});

router.patch("/update_translation_key", async (request, response) => {
  const { translationName, section, key, value, fieldToUpdate } = request.body;

  try {
    await translationModel.findOneAndUpdate(
      {
        translationName,
        "translations.sectionName": section,
      },
      {
        $set: {
          [`translations.$.translationKeys.$[arr].${fieldToUpdate}`]: value,
        },
      },
      {
        arrayFilters: [{ "arr.key": key }],
      }
    );

    try {
      const resA = await translationModel.findOne({
        translationName,
        "translations.sectionName": section,
      });

      response.status(201).send(resA);
    } catch (error) {
      response.status(500).send(error);
    }
  } catch (error) {
    response.status(500).send(error);
  }
});

module.exports.translationsRouter = router;
