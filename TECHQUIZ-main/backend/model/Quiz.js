
    question: {
        type: String,
        required: true,
        trim: true
    },
    options: {
        type: [String],
        required: true,
        validate: {
            validator: v =>
                v.length === 4 && v.every(opt => opt && opt.trim()),
            message: "Each question must contain 4 valid options"
        }
    },
    answerKey: {
        type: String,
        enum: ["A", "B", "C", "D"],
        required: true
    }


questionSchema.virtual("answerText").get(function () {
    const map = { A: 0, B: 1, C: 2, D: 3 };
    return this.options[map[this.answerKey]];
});


    technology: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    level: {
        type: String,
        enum: ["Basic", "Intermediate", "Advanced"],
        required: true
    },
    timeLimit: {
        type: Number,
        required: true,
        min: 1
    },
    questions: {
        type: [questionSchema],
        required: true
    },
    totalQuestions: Number,
    createdBy: {
        type: String,
        required: true
    }
