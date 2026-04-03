// Mathematics Questions - Junior Secondary (Grade 7-9)
// 400+ questions covering algebra, geometry, statistics, trigonometry

const mathQuestionsJunior = {
    grade7: [
        { question: "What is 5x + 3 when x = 2?", options: ["10", "11", "12", "13"], correct: 3 },
        { question: "Solve: 2x = 10. x = ?", options: ["3", "4", "5", "6"], correct: 2 },
        { question: "What is 3² + 4²?", options: ["20", "24", "25", "30"], correct: 2 },
        { question: "What is √25?", options: ["4", "5", "6", "7"], correct: 1 },
        { question: "What is the area of a triangle with base 6 and height 8?", options: ["20", "24", "30", "48"], correct: 1 },
        { question: "What is 2³ + 3²?", options: ["15", "16", "17", "18"], correct: 3 },
        { question: "Solve: x - 5 = 12. x = ?", options: ["15", "16", "17", "18"], correct: 3 },
        { question: "What is 25% of 200?", options: ["40", "50", "60", "70"], correct: 1 },
        { question: "What is the perimeter of a rectangle 5m × 8m?", options: ["20", "26", "40", "50"], correct: 1 },
        { question: "Convert 3/5 to percentage", options: ["40%", "50%", "60%", "70%"], correct: 2 },
        { question: "What is -5 + 8?", options: ["2", "3", "4", "5"], correct: 1 },
        { question: "What is -3 × -4?", options: ["10", "11", "12", "13"], correct: 3 },
        { question: "What is 2.5 + 3.75?", options: ["6", "6.15", "6.25", "6.5"], correct: 3 },
        { question: "Solve: 3x + 2 = 11. x = ?", options: ["2", "3", "4", "5"], correct: 2 },
        { question: "What is the mean of 4, 8, 12?", options: ["6", "7", "8", "9"], correct: 2 },
        { question: "What is the volume of a cube with side 4cm?", options: ["16", "48", "64", "96"], correct: 2 },
        { question: "What is √64?", options: ["6", "7", "8", "9"], correct: 2 },
        { question: "What is 1/4 + 1/2?", options: ["1/2", "3/4", "5/6", "1"], correct: 1 },
        { question: "What is 10% of 350?", options: ["30", "35", "40", "45"], correct: 1 },
        { question: "What is the angle sum in a triangle?", options: ["90°", "180°", "270°", "360°"], correct: 1 }
    ],
    grade8: [
        { question: "Solve: 4x - 3 = 13. x = ?", options: ["3", "4", "5", "6"], correct: 2 },
        { question: "What is 5² + 12²?", options: ["100", "119", "144", "169"], correct: 3 },
        { question: "What is √144?", options: ["10", "11", "12", "13"], correct: 2 },
        { question: "Factorize: x² + 5x + 6", options: ["(x+1)(x+6)", "(x+2)(x+3)", "(x+2)(x+4)", "(x+3)(x+3)"], correct: 1 },
        { question: "What is the area of a circle with radius 5cm?", options: ["25π", "10π", "75π", "100π"], correct: 0 },
        { question: "What is sin(90°)?", options: ["0", "0.5", "1", "∞"], correct: 2 },
        { question: "What is cos(0°)?", options: ["0", "0.5", "1", "∞"], correct: 2 },
        { question: "What is the slope of a line passing through (0,0) and (2,4)?", options: ["1", "2", "3", "4"], correct: 1 },
        { question: "What is the median of 2, 5, 8, 9, 11?", options: ["5", "7", "8", "9"], correct: 2 },
        { question: "What is the mode of 1, 2, 2, 3, 3, 3?", options: ["1", "2", "3", "no mode"], correct: 2 },
        { question: "Solve: 2(x + 3) = 14. x = ?", options: ["2", "3", "4", "5"], correct: 2 },
        { question: "What is 5⁻²?", options: ["1/5", "1/10", "1/25", "1/50"], correct: 2 },
        { question: "What is 2³ × 2²?", options: ["2⁵", "2⁶", "32", "64"], correct: 0 },
        { question: "What is the area of a trapezoid with parallel sides 4 and 6, height 3?", options: ["12", "15", "18", "24"], correct: 1 },
        { question: "What is |−7|?", options: ["-7", "0", "7", "14"], correct: 2 },
        { question: "Solve: x/3 = 5. x = ?", options: ["10", "12", "15", "18"], correct: 2 },
        { question: "What is 3.5²?", options: ["10.5", "12.25", "12.5", "14.25"], correct: 1 },
        { question: "What is the circumference of a circle with diameter 10cm?", options: ["10π", "20π", "25π", "100π"], correct: 0 },
        { question: "What is the standard deviation used for?", options: ["measure center", "measure spread", "measure shape", "measure correlation"], correct: 1 },
        { question: "What is tan(45°)?", options: ["0", "0.5", "1", "√2"], correct: 2 }
    ],
    grade9: [
        { question: "Solve: 2x² + 5x - 3 = 0. What are the solutions?", options: ["x=0.5, x=-3", "x=1, x=-3", "x=0.5, x=3", "x=1, x=3"], correct: 0 },
        { question: "What is the discriminant of 2x² + 5x - 3?", options: ["25", "49", "64", "81"], correct: 2 },
        { question: "What is √(16 + 9)?", options: ["5", "5.5", "6", "7"], correct: 0 },
        { question: "In a 3-4-5 triangle, what is sin of the smallest angle?", options: ["3/5", "4/5", "3/4", "5/3"], correct: 0 },
        { question: "What is the probability of rolling a 6 on a die?", options: ["1/6", "1/5", "1/4", "1/3"], correct: 0 },
        { question: "What is the y-intercept of y = 2x + 5?", options: ["2", "5", "7", "10"], correct: 1 },
        { question: "Solve: x² = 49. What is x?", options: ["±5", "±6", "±7", "±8"], correct: 2 },
        { question: "What is the slope of a vertical line?", options: ["0", "1", "undefined", "infinite"], correct: 2 },
        { question: "What is (2/3)³?", options: ["2/3", "8/27", "6/9", "8/9"], correct: 1 },
        { question: "Solve: 3x + 2y = 10, x + y = 4. x = ?", options: ["1", "2", "3", "4"], correct: 2 },
        { question: "What is the range of 1, 5, 3, 9, 2?", options: ["4", "5", "8", "9"], correct: 2 },
        { question: "What is sin²θ + cos²θ?", options: ["0", "1", "2", "∞"], correct: 1 },
        { question: "What is log₁₀(100)?", options: ["1", "2", "3", "10"], correct: 1 },
        { question: "What is e (approximately)?", options: ["2.14", "2.71", "3.14", "3.71"], correct: 1 },
        { question: "What is the area of a regular hexagon with side 2?", options: ["6", "6√3", "12", "12√3"], correct: 1 },
        { question: "What is the surface area of a sphere with radius 3?", options: ["9π", "12π", "36π", "108π"], correct: 2 },
        { question: "What is ∫x dx from 0 to 2?", options: ["1", "2", "3", "4"], correct: 2 },
        { question: "What is the volume of a cone with radius 3 and height 4?", options: ["4π", "12π", "36π", "48π"], correct: 1 },
        { question: "What is the probability of getting 2 heads in 3 coin flips?", options: ["1/8", "2/8", "3/8", "4/8"], correct: 2 },
        { question: "Solve: log₂(x) = 3. x = ?", options: ["6", "8", "9", "12"], correct: 1 }
    ]
};

// Export for browser
if (typeof module !== 'undefined' && module.exports) {
    module.exports = mathQuestionsJunior;
}
