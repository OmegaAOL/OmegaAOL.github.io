/* Search box and sortable headings. Plain old JavaScript, so it also runs in old IE. */
(function () {
  var table = document.getElementById("list");
  var body = table.tBodies[0];
  var heads = table.tHead.rows[0].cells;
  var sorted = 0;
  var direction = 1;

  function text(node) {
    return (node.textContent || node.innerText || "").toLowerCase();
  }

  var input = document.createElement("input");
  input.type = "text";
  input.title = "Search this list";
  var label = document.createElement("label");
  label.appendChild(document.createTextNode("Search: "));
  label.appendChild(input);
  document.getElementById("tools").appendChild(label);

  input.onkeyup = function () {
    var query = input.value.toLowerCase();
    for (var i = 0; i < body.rows.length; i++) {
      var found = text(body.rows[i]).indexOf(query) > -1;
      body.rows[i].style.display = found ? "" : "none";
    }
  };

  function sortBy(column) {
    direction = column === sorted ? -direction : 1;
    sorted = column;
    var rows = [];
    for (var i = 0; i < body.rows.length; i++) {
      rows.push(body.rows[i]);
    }
    rows.sort(function (a, b) {
      var x = text(a.cells[column]);
      var y = text(b.cells[column]);
      return x === y ? 0 : x > y ? direction : -direction;
    });
    for (var j = 0; j < rows.length; j++) {
      body.appendChild(rows[j]);
    }
  }

  function makeSortable(column) {
    var link = document.createElement("a");
    link.href = "#";
    link.title = "Sort by this column";
    while (heads[column].firstChild) {
      link.appendChild(heads[column].firstChild);
    }
    heads[column].appendChild(link);
    link.onclick = function () {
      sortBy(column);
      return false;
    };
  }

  for (var i = 0; i < heads.length; i++) {
    if (i !== 2) {
      makeSortable(i);
    }
  }
})();
