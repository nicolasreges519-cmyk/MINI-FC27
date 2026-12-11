extends Control

const MATCH_SCENE := "res://scenes/match.tscn"

var content: VBoxContainer

func _ready() -> void:
	_build_menu()

func _build_menu() -> void:
	var bg := ColorRect.new()
	bg.color = Color("#071426")
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(bg)

	var center := CenterContainer.new()
	center.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(center)

	content = VBoxContainer.new()
	content.custom_minimum_size = Vector2(420, 0)
	content.add_theme_constant_override("separation", 14)
	center.add_child(content)

	var title := Label.new()
	title.text = "MINI FC27"
	title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	title.add_theme_font_size_override("font_size", 48)
	content.add_child(title)

	var subtitle := Label.new()
	subtitle.text = "FUTEBOL 3D • PROJETO GODOT"
	subtitle.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	subtitle.add_theme_color_override("font_color", Color("#9db7d5"))
	content.add_child(subtitle)

	_add_button("PARTIDA AMISTOSA", _start_match)
	_add_button("CARREIRA DE JOGADOR", func(): _show_notice("Carreira de jogador: migração dos sistemas e integração com partidas em desenvolvimento."))
	_add_button("CARREIRA DE TREINADOR", func(): _show_notice("Carreira de treinador: gestão de elenco, táticas e temporada serão migradas por etapas."))
	_add_button("TORNEIOS", func(): _show_notice("Central de torneios: estrutura de competições será integrada ao calendário e às partidas reais."))
	_add_button("CONTROLES", func(): _show_notice("Teclado: WASD ou setas. Controle: analógico esquerdo. Passe: E / A. Chute: Espaço / B."))

	var note := Label.new()
	note.text = "Versão inicial da migração • Recursos serão adicionados e testados por etapas"
	note.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	note.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	note.add_theme_color_override("font_color", Color("#8ca0b8"))
	content.add_child(note)

func _add_button(label_text: String, callback: Callable) -> void:
	var button := Button.new()
	button.text = label_text
	button.custom_minimum_size = Vector2(0, 54)
	button.add_theme_font_size_override("font_size", 18)
	button.pressed.connect(callback)
	content.add_child(button)

func _start_match() -> void:
	get_tree().change_scene_to_file(MATCH_SCENE)

func _show_notice(message: String) -> void:
	var dialog := AcceptDialog.new()
	dialog.title = "MINI FC27"
	dialog.dialog_text = message
	add_child(dialog)
	dialog.popup_centered()
