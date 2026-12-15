const input =
  "goovrrvvrorvyvyovoooyovgoyyovgrvgrgyorggogyyvyvroggrgygogrroyogoyvoyryrorgvogogvvoorgrogrrrggyvgrgovoovroygyrggrvrrrggyvvgyoyyvrrvryovyvrryrryoogrogovrrorrryyorroroovgorgvvgvrrrovgooryoyovgorvvogrvryyrrvgvgrrrygoyrryrrrvgvrvyyovrgvrorygrorgrrygrgoyoryyogrvvgrrygvoovvvyrrrgrrrvororrrorygrvvorrggrygyorovvrrrorvggrrgovgrorovogggooygrrgvvogvorgygorgrvogryrrrrrvvvyvvrgrgrorvoyogogooogrrgvvvvoyroorvvryggvorrryrorygvrryyvorgyorggovrrgororrvgvgoovooyvvvvyoyovogorrrrryovyrroggooorgvgroryrogggryygvygrrvygroyvrgogrvvogrvrgggggrgroogoryvgrvoororgogggvoyvoooyrvgyvgygovgvrygrvrvyryoyrygvgrvvvryvrggrvorvgyyryrroogovrvooryggvooyvrvrorvvgggyvogorgrrrroyovrrgrrooovovvrogrooyrgoovgvrrgorovgogvoggrorrorrovyggyorrrorrvrryrgorrroyorgrvryogovgvroovvrygvyvrrgrorroggvovooorrgyvgogyrooovyroyrrooyrgvgvoorogrvyvoyygorrrvorroroggrrovvrvrvrrgrorrrgyrygogvyrvrorovyvyrryrvryvrrrgggygrovvrroyvvyyoorvvvvogoyogvoogrrvggyrvgyrooorrrgovvgvyygorgrrvgrrryvrvroororyrorvyrvyvroorvgroor";

const wayPoints = "roygbv";
const startingPoint = "r";

function calcDistanceTraveled(program: string) {
  let currentIndex = wayPoints.indexOf("r");
  let amountTraveled = 0;
  program.split("").forEach((target) => {
    const indexOfNewTarget = wayPoints.indexOf(target);
    if (indexOfNewTarget > currentIndex) {
      amountTraveled += indexOfNewTarget - currentIndex;
    } else {
      amountTraveled += wayPoints.length - currentIndex + indexOfNewTarget;
    }
    currentIndex = wayPoints.indexOf(target);
  });
  return amountTraveled;
}

function getFurthestFromPoint(currentLetter: string, wayPoints: Array<string>) {
  const indexOfCurrentLetter = wayPoints.indexOf(currentLetter);
  const distances = wayPoints.map((letter, index) => {
    if (index === indexOfCurrentLetter) return wayPoints.length;
    if (index < indexOfCurrentLetter) {
      return wayPoints.length - indexOfCurrentLetter + index;
    } else {
      return index - indexOfCurrentLetter;
    }
  });
  return distances;
}

function calculateLongestProgramLength(
  program: string,
  wayPoints: string,
  startLetter: string,
) {
  let totalProgramLength = 0;
  let remainingWaypoints = wayPoints.split("");
  let currentStartingPoint = startLetter;
  const occurrencesPerLetter = getOccurancesPerLetter(program);

  while (remainingWaypoints.length > 0) {
    const furthestLetterAndDisance = getFurthestLetterAndDistance(
      currentStartingPoint,
      wayPoints.split(""),
      remainingWaypoints,
      Object.keys(occurrencesPerLetter),
    );

    if (!furthestLetterAndDisance) {
      // If null is returned form furthestletterAndDistance, that means there are no more letters that occur.
      break;
    }

    const { letter, distance } = furthestLetterAndDisance;
    const totalLetterLength =
      distance + (occurrencesPerLetter[letter] - 1) * wayPoints.length;

    totalProgramLength += totalLetterLength;
    remainingWaypoints.splice(remainingWaypoints.indexOf(letter), 1);
    currentStartingPoint = letter;
  }

  return totalProgramLength;
}

function getOccurancesPerLetter(program: string) {
  const occurrencesPerLetter: Record<string, number> = {};
  program.split("").forEach((letter) => {
    if (!occurrencesPerLetter[letter]) {
      occurrencesPerLetter[letter] = 0;
    }
    occurrencesPerLetter[letter]++;
  });

  return occurrencesPerLetter;
}

// It's possible that the furthest letter doesn't occur, so we would have to get the furthest one that also occurs.
function getFurthestLetterAndDistance(
  start: string,
  originalWaypoints: Array<string>,
  remainingWaypoints: Array<string>,
  validLetters: Array<string>,
) {
  let letterDistances = getFurthestFromPoint(start, originalWaypoints);
  let letterAndDistance = null;

  for (let i = 0; i < letterDistances.length; i++) {
    const furthestLetterIndex = letterDistances.indexOf(
      Math.max(...letterDistances),
    );
    const furthestLetter = originalWaypoints[furthestLetterIndex];

    if (
      validLetters.indexOf(furthestLetter) >= 0 &&
      remainingWaypoints.indexOf(furthestLetter) >= 0
    ) {
      letterAndDistance = {
        letter: furthestLetter,
        distance: letterDistances[furthestLetterIndex],
      };
      break;
    } else {
      letterDistances[furthestLetterIndex] = -1;
    }
  }

  return letterAndDistance;
}

console.log(calculateLongestProgramLength(input, wayPoints, startingPoint));
