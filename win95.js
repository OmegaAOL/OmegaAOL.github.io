/* Windows 95 product key tester. Old-style JavaScript so it also runs in old IE. */
(function () {
  var field = document.getElementById("productKey");
  var label = document.getElementById("infoLabel");
  var blocked = /^(333|444|555|666|777|888|999)$/;

  function say(message, state) {
    label.innerHTML = message;
    label.className = state || "";
  }

  function reject(message) {
    field.value = "";
    say(message, "bad");
  }

  function digitSum(digits) {
    var sum = 0;
    for (var i = 0; i < digits.length; i++) {
      sum += parseInt(digits.charAt(i), 10);
    }
    return sum;
  }

  function random(count) {
    return Math.floor(Math.random() * count);
  }

  /* Seven random digits whose sum divides by 7. */
  function sevenDigits() {
    var digits = "";
    for (var i = 0; i < 6; i++) {
      digits += random(10);
    }
    return digits + ((7 - (digitSum(digits) % 7)) % 7);
  }

  function checkRetail(key) {
    if (blocked.test(key.substring(0, 3))) {
      reject("Invalid Retail Key: First three digits are restricted.");
    } else if (digitSum(key.substring(4)) % 7 !== 0) {
      reject("Invalid Retail Key: Digit sum not divisible by 7.");
    } else {
      field.value = key;
      say("Valid Retail Key!", "good");
    }
  }

  function checkOem(key) {
    var parts = key.split("-");
    var day = parseInt(parts[0].substring(0, 3), 10);
    var year = parseInt(parts[0].substring(3), 10);
    if (day < 1 || day > 366) {
      reject("Invalid OEM Key: Day of year is out of range (001-366).");
    } else if (year < 95 && year > 3) {
      reject("Invalid OEM Key: Year is out of range (95-03).");
    } else if (digitSum(parts[2]) % 7 !== 0) {
      reject("Invalid OEM Key: Digit sum not divisible by 7.");
    } else {
      field.value = key;
      say("Valid OEM Key!", "good");
    }
  }

  document.getElementById("validate").onclick = function () {
    var key = field.value.replace(/^\s+|\s+$/g, "").toUpperCase();
    if (/^\d{3}-\d{7}$/.test(key)) {
      checkRetail(key);
    } else if (/^\d{5}-OEM-\d{7}-\d{5}$/.test(key)) {
      checkOem(key);
    } else {
      reject("Invalid: Unknown key format. Please check for typos.");
    }
  };

  document.getElementById("retail").onclick = function () {
    var prefix;
    do {
      prefix = String(random(900) + 100);
    } while (blocked.test(prefix));
    field.value = prefix + "-" + sevenDigits();
    say("Generated Retail Key");
  };

  document.getElementById("oem").onclick = function () {
    var day = ("00" + (random(366) + 1)).slice(-3);
    var year = random(5) + 95;
    field.value = day + year + "-OEM-" + sevenDigits() + "-" + (random(90000) + 10000);
    say("Generated OEM Key");
  };
})();
