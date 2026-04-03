// Mathematics Questions - Senior Secondary & KCSE (Grade 10-12, Form 3-4)
// 300+ advanced mathematics questions

const mathQuestionsSenior = {
    grade10: [
        { question: "Solve: x² - 7x + 12 = 0", options: ["x=3, x=4", "x=2, x=5", "x=1, x=6", "x=0, x=7"], correct: 0 },
        { question: "What is the vertex of y = x² - 4x + 3?", options: ["(1,2)", "(2,-1)", "(2,1)", "(3,0)"], correct: 1 },
        { question: "What is the sum of an arithmetic series with first term 2, last term 20, and 10 terms?", options: ["90", "100", "110", "120"], correct: 2 },
        { question: "What is the 5th term of the geometric sequence 2, 6, 18, ...?", options: ["162", "486", "648", "1458"], correct: 0 },
        { question: "Solve: sin(x) = 0.5 for 0° ≤ x ≤ 360°", options: ["30°, 150°", "45°, 135°", "60°, 120°", "90°, 270°"], correct: 0 },
        { question: "What is the equation of a line passing through (1,2) and (3,6)?", options: ["y=2x", "y=2x+1", "y=2x-1", "y=x+1"], correct: 0 },
        { question: "What is the distance between (0,0) and (3,4)?", options: ["4", "5", "6", "7"], correct: 1 },
        { question: "What is tan(60°)?", options: ["1", "√2", "√3", "2"], correct: 2 },
        { question: "What is the midpoint of (2,4) and (8,10)?", options: ["(4,6)", "(5,7)", "(5,6)", "(6,7)"], correct: 1 },
        { question: "Solve: 2ˣ = 32. x = ?", options: ["4", "5", "6", "7"], correct: 1 },
        { question: "What is C(5,2)?", options: ["10", "20", "25", "30"], correct: 0 },
        { question: "What is P(4,2)?", options: ["6", "8", "10", "12"], correct: 3 },
        { question: "What is the standard deviation of 2, 4, 6, 8?", options: ["2", "2.24", "2.45", "2.83"], correct: 3 },
        { question: "What is the inverse of f(x) = 2x + 3?", options: ["f⁻¹(x) = (x-3)/2", "f⁻¹(x) = (x+3)/2", "f⁻¹(x) = 2x-3", "f⁻¹(x) = 3x+2"], correct: 0 },
        { question: "What is the domain of y = √(x-3)?", options: ["x ≥ 3", "x > 3", "x ≤ 3", "x < 3"], correct: 0 },
        { question: "What is the asymptote of y = 1/x?", options: ["x=0", "x=1", "y=1", "y=0"], correct: 0 },
        { question: "What is log₁₀(1000)?", options: ["1", "2", "3", "4"], correct: 2 },
        { question: "What is e^ln(5)?", options: ["3", "4", "5", "6"], correct: 2 },
        { question: "What is the binomial expansion of (x+y)²?", options: ["x²+2xy+y²", "x²+xy+y²", "x²-2xy+y²", "x²+y²"], correct: 0 },
        { question: "What is the 4th term of (2x-3)⁵?", options: ["-1080x²", "-360x²", "360x²", "1080x²"], correct: 0 }
    ],
    grade11: [
        { question: "What is the derivative of 3x²?", options: ["3x", "6x", "9x", "6x²"], correct: 1 },
        { question: "What is the integral of 2x?", options: ["2x²", "x²+C", "2x²+C", "x²"], correct: 2 },
        { question: "What is the limit of (x²-1)/(x-1) as x→1?", options: ["0", "1", "2", "undefined"], correct: 2 },
        { question: "What is the equation of a circle with center (3,4) and radius 5?", options: ["(x-3)²+(y-4)²=25", "(x+3)²+(y+4)²=25", "(x-3)²+(y-4)²=5", "(x+3)²+(y+4)²=5"], correct: 0 },
        { question: "What is the eccentricity of an ellipse?", options: ["always 1", "always > 1", "0 < e < 1", "always 0"], correct: 2 },
        { question: "What is the focus of a parabola y² = 4x?", options: ["(0,1)", "(1,0)", "(2,0)", "(4,0)"], correct: 2 },
        { question: "What is sin(120°)?", options: ["1/2", "√3/2", "-√3/2", "-1/2"], correct: 1 },
        { question: "What is cos(180°)?", options: ["0", "1", "-1", "undefined"], correct: 2 },
        { question: "What is cot(45°)?", options: ["0", "1", "√2", "undefined"], correct: 1 },
        { question: "What is the sum of an infinite geometric series with a=2 and r=1/2?", options: ["2", "3", "4", "5"], correct: 2 },
        { question: "What is C(n,r)?", options: ["n!/(r!(n-r)!)", "n!/(n-r)!", "r!/(n-r)!", "n!"], correct: 0 },
        { question: "What is the normal distribution also called?", options: ["Poisson", "Gaussian", "Binomial", "Exponential"], correct: 1 },
        { question: "What is the z-score formula?", options: ["(x-μ)/σ", "(x+μ)/σ", "(x-σ)/μ", "(x+σ)/μ"], correct: 0 },
        { question: "What is the correlation coefficient between -1 and 1?", options: ["true", "false", "sometimes", "never"], correct: 0 },
        { question: "What is the chi-square test used for?", options: ["independence", "mean test", "regression", "correlation"], correct: 0 },
        { question: "What is the determinant of [[1,2],[3,4]]?", options: ["-2", "-1", "0", "2"], correct: 0 },
        { question: "What is the trace of a matrix?", options: ["sum of diagonal", "sum of off-diagonal", "sum of all", "product of diagonal"], correct: 0 },
        { question: "What is an eigenvector?", options: ["scaled by eigenvalue", "rotated by angle", "translated", "reflected"], correct: 0 },
        { question: "What is the rank of [[1,2,3],[2,4,6],[1,2,3]]?", options: ["1", "2", "3", "undefined"], correct: 0 },
        { question: "What is the null space dimension?", options: ["rank", "nullity", "n-rank", "rank+1"], correct: 2 }
    ],
    form3: [
        { question: "Solve: sin(2x) = 1 for 0° ≤ x ≤ 360°", options: ["45°", "90°", "135°", "45°, 225°"], correct: 2 },
        { question: "What is the solution to cos(2x) = 0.5?", options: ["30°", "60°", "45°", "60°, 300°"], correct: 3 },
        { question: "What is the general solution to tan(x) = 1?", options: ["45° + 180°n", "90° + 180°n", "30° + 180°n", "60° + 180°n"], correct: 0 },
        { question: "What is the sum of the roots of 3x² - 7x + 2 = 0?", options: ["7/3", "-7/3", "2/3", "3/7"], correct: 0 },
        { question: "What is the product of the roots of 2x² - 5x + 3 = 0?", options: ["5/2", "3/2", "2/3", "1/2"], correct: 1 },
        { question: "What is the remainder when x³ + 2x² - x + 5 is divided by x - 1?", options: ["5", "6", "7", "8"], correct: 2 },
        { question: "What is the factor of x³ - 8?", options: ["(x-2)(x²+2x+4)", "(x-2)(x²-2x+4)", "(x+2)(x²-2x+4)", "(x-2)(x²+4x+4)"], correct: 0 },
        { question: "What is the solution to 2^(x-1) = 8?", options: ["2", "3", "4", "5"], correct: 2 },
        { question: "What is the solution to log₂(x) + log₂(3) = 3?", options: ["8/3", "8", "6", "4"], correct: 0 },
        { question: "What is the absolute value of -3.5?", options: ["-3.5", "3.5", "0", "7"], correct: 1 },
        { question: "What is the equation of the tangent line to y = x² at (2,4)?", options: ["y=4x-4", "y=4x-8", "y=2x", "y=2x+4"], correct: 0 },
        { question: "What is the rate of change of y = 3x³ at x = 1?", options: ["3", "6", "9", "12"], correct: 2 },
        { question: "What is the maximum value of f(x) = -x² + 4x - 3?", options: ["1", "2", "3", "4"], correct: 0 },
        { question: "What is the minimum value of f(x) = x² - 6x + 5?", options: ["-4", "-3", "-2", "-1"], correct: 0 },
        { question: "What is the critical point of f(x) = x³ - 3x?", options: ["(1,-2), (-1,2)", "(1,2), (-1,-2)", "(2,2), (-2,-2)", "(1,1), (-1,-1)"], correct: 0 },
        { question: "What is the inflection point of f(x) = x³?", options: ["(0,0)", "(1,1)", "(-1,-1)", "undefined"], correct: 0 },
        { question: "What is lim(x→∞) (2x² + 3x)/(3x² - 1)?", options: ["0", "1/3", "2/3", "2"], correct: 2 },
        { question: "What is the integral of sin(x)?", options: ["cos(x)+C", "-cos(x)+C", "sin(x)+C", "-sin(x)+C"], correct: 1 },
        { question: "What is ∫₀¹ 2x dx?", options: ["0", "0.5", "1", "2"], correct: 2 },
        { question: "What is the volume of a solid of revolution?", options: ["∫πy² dx", "∫2πxy dx", "∫πx² dy", "all correct"], correct: 3 }
    ],
    form4: [
        { question: "What is the mean of a normal distribution?", options: ["median", "mode", "μ", "all same"], correct: 3 },
        { question: "What is the standard deviation symbol?", options: ["μ", "σ", "λ", "π"], correct: 1 },
        { question: "What is the probability of success in binomial distribution?", options: ["p", "q", "n", "x"], correct: 0 },
        { question: "What is the Poisson parameter?", options: ["λ", "μ", "σ", "p"], correct: 0 },
        { question: "What is the null hypothesis typically?", options: ["no effect", "positive effect", "negative effect", "any effect"], correct: 0 },
        { question: "What is the alternative hypothesis?", options: ["effect exists", "no effect", "positive effect", "negative effect"], correct: 0 },
        { question: "What is a Type I error?", options: ["reject true null", "accept false null", "correct decision", "false negative"], correct: 0 },
        { question: "What is a Type II error?", options: ["accept false null", "reject true null", "correct decision", "false positive"], correct: 0 },
        { question: "What is the p-value?", options: ["probability of data if null true", "probability of hypothesis", "significance level", "test statistic"], correct: 0 },
        { question: "What is α (significance level) typically?", options: ["0.01", "0.05", "0.10", "varies"], correct: 1 },
        { question: "What is the confidence interval at 95%?", options: ["μ ± 1.96σ/√n", "μ ± 1.645σ/√n", "μ ± 2.576σ/√n", "μ ± σ"], correct: 0 },
        { question: "What is the z-value for 95% CI?", options: ["1.645", "1.96", "2.576", "2.33"], correct: 1 },
        { question: "What is the t-test used for?", options: ["small samples", "large samples", "chi-square", "ANOVA"], correct: 0 },
        { question: "What is ANOVA used for?", options: ["comparing means", "variances equal", "correlation", "regression"], correct: 0 },
        { question: "What is Pearson's r range?", options: ["-1 to 1", "0 to 1", "-∞ to ∞", "0 to ∞"], correct: 0 },
        { question: "What does r = -1 indicate?", options: ["perfect positive", "perfect negative", "no correlation", "weak correlation"], correct: 1 },
        { question: "What is the regression equation?", options: ["y = a + bx", "y = bx", "y = a", "y = x"], correct: 0 },
        { question: "What is R² called?", options: ["correlation", "coefficient determination", "standard error", "variance"], correct: 1 },
        { question: "What is the chi-square statistic measures?", options: ["difference from expected", "mean difference", "correlation", "regression"], correct: 0 },
        { question: "What is sampling error?", options: ["sample differs from population", "measurement error", "calculation error", "recording error"], correct: 0 }
    ]
};

// Export for browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = mathQuestionsSenior;
}
