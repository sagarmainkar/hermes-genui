"""The shared item contract (blocks/core.py): one unknown-value rule, identity, detail, actions, saved-state
key, accessibility words and export text, inherited by list, checklist and cards.
"""

import importlib

from conftest import load_plugin_package

load_plugin_package()
core = importlib.import_module("hermes_genui.blocks.core")
blocks = importlib.import_module("hermes_genui.blocks")


def test_unknown_is_not_absence_and_zero_is_not_unknown():
    assert core.unknown_kind({}, "value") == "absent"
    assert core.unknown_kind({"value": None}, "value") == "null"
    assert core.unknown_kind({"value": " Unknown "}, "value") == "unknown"
    assert core.unknown_kind({"value": 0}, "value") == "known"
    assert core.unknown_fields({"value": None, "price": 0}, ("value", "price", "rating")) == ("value",)


def test_value_slot_keeps_the_list_rule():
    assert core.value_slot({"price": None, "badge": "Iconic"}, ("price", "badge")) == "–"
    assert core.value_slot({"value": "", "badge": "Iconic"}, ("value", "badge")) == "Iconic"
    assert core.value_slot({"value": "unknown"}, ("value",)) == "unknown"
    assert core.value_slot({"value": "unknown"}, ("value",), unknown_word_slot=True) == "–"
    assert core.value_slot({}, ("value",)) == ""


def test_item_core_identity_state_key_actions_and_words():
    item = {"id": "MC-12", "title": "Mission Control", "status": None,
            "action": {"label": "Open", "run": "Open Mission Control"},
            "info": [{"type": "text", "text": "Parked until Friday."}]}
    found = core.item_core("cards", item, 0, export_text="**Mission Control**", unknown=("status",))
    assert found.identity == "MC-12"
    assert found.state_key == "cards:MC-12"
    assert found.actions[0].label == "Open"
    assert "Parked until Friday" in found.detail
    assert found.accessibility_label == "Mission Control"
    assert "unknown: status" in found.accessibility_description
    assert found.export_text == "**Mission Control**"
    assert found.unknown_fields == ("status",)


def test_item_core_without_an_id_is_positional_like_todays_ticks():
    found = core.item_core("checklist", {"text": "Charger"}, 2, title_fields=("text", "title"))
    assert found.identity == "2"
    assert found.state_key == "checklist:2"
    assert found.title == "Charger"


def test_the_three_migrated_blocks_keep_their_text():
    # Behaviour is identical to before the extraction; these are the blocks' own long-standing shapes.
    assert blocks.TYPES["list"][1]({"type": "list", "items": [
        {"title": "Shop A", "value": None}, {"title": "Shop B", "value": 0}]}) == "- Shop A · –\n- Shop B · 0"
    assert blocks.TYPES["checklist"][1]({"type": "checklist", "title": "Move", "items": [
        {"text": "Copy", "state": "active", "owner": "P"}]}) == "**Move**\n- [ ] Copy (in progress, P)"
    cards = blocks.TYPES["cards"][1]({"type": "cards", "items": [
        {"title": "Quiet", "metrics": [{"label": "velocity", "value": "unknown"}]}]})
    assert "velocity unknown" in cards
    assert cards.rstrip().endswith("unknown")  # an unknown figure never reads as a calm clear
