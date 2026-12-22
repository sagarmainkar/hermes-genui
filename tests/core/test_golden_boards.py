"""Golden boards (0.6 experiment): boards in the shapes 0.4/0.5 already store must keep validating, reading
as text, and restoring saved state while the shared block core is extracted underneath them.

The fixtures pin three shapes that have bitten before: a table cell past the old 120-character cut, a living
checklist board with saved ticks that then updates in place, and an envelope board (placement, links,
follow-ups) of the kind viewed from another machine or profile.
"""

import importlib
import json
from pathlib import Path

import pytest

from conftest import load_plugin_package

load_plugin_package()
check = importlib.import_module("hermes_genui.core.check")
store = importlib.import_module("hermes_genui.core.store")
text_fallback = importlib.import_module("hermes_genui.hooks.text_fallback")

GOLDEN = json.loads((Path(__file__).parent.parent / "fixtures" / "golden_boards.json").read_text(encoding="utf-8"))


@pytest.mark.parametrize("name", sorted(GOLDEN))
def test_golden_board_validates_and_reads_as_text(name):
    entry = GOLDEN[name]
    blocks = store.blocks_of(entry["board"])
    assert check.check_blocks(blocks) == []
    text = text_fallback.blocks_as_text(blocks, limit=None)
    for expected in entry["expect_text"]:
        assert expected in text


@pytest.mark.parametrize("name", sorted(GOLDEN))
def test_golden_board_round_trips_through_the_store(name, tmp_path):
    entry = GOLDEN[name]
    board_id = store.save(entry["board"], root=tmp_path)
    assert store.load(board_id, root=tmp_path) == entry["board"]
    if entry["state"]:
        store.save_state(board_id, entry["state"], root=tmp_path)
        assert store.load_state(board_id, root=tmp_path) == entry["state"]


def test_long_table_cell_is_stored_whole(tmp_path):
    cell = GOLDEN["long_table_cell"]["board"][0]["rows"][0][1]
    assert 121 <= len(cell) <= 500
    board_id = store.save(GOLDEN["long_table_cell"]["board"], root=tmp_path)
    assert store.load(board_id, root=tmp_path)[0]["rows"][0][1] == cell
    # The drawing keeps 500 characters and wraps (#144); the text fallback still cuts a cell at MAX_CELL
    # with an ellipsis. Pinned here as current behaviour, and recorded in experiments/0.6-salvage-measurements.md
    # as a divergence for the shared core to settle, not silently changed by this experiment.
    text = text_fallback.blocks_as_text(GOLDEN["long_table_cell"]["board"], limit=None)
    assert cell not in text
    assert "…" in text


def test_living_board_updates_in_place_and_keeps_its_ticks(tmp_path):
    entry = GOLDEN["living_checklist"]
    board_id = store.save(entry["board"], root=tmp_path)
    store.save_state(board_id, entry["state"], root=tmp_path)
    assert store.update(board_id, entry["update"], root=tmp_path) == board_id
    board = store.load(board_id, root=tmp_path)
    assert store.version_of(board) == 2
    assert store.blocks_of(board) == entry["update"]
    assert store.load_state(board_id, root=tmp_path) == entry["state"]
    assert [v["version"] for v in store.load_versions(board_id, root=tmp_path)] == [1]


def test_board_in_another_profile_store_is_found_for_reading(tmp_path):
    active, other = tmp_path / "active", tmp_path / "other"
    active.mkdir()
    other.mkdir()
    board_id = store.save(GOLDEN["cross_machine_board"]["board"], root=other)
    assert store.find_root(board_id, roots=[active, other]) == other
    board = store.load(board_id, root=other)
    assert store.align_of(board) == "center"
    assert store.links_of(board)[0]["id"] == "aabbccdd"
    assert store.follow_ups_of(board)[0]["label"] == "Compare"
