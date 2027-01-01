// شخصيات الكرتون. الاسم نفسه له الشكل والصوت نفسه في كل الحلقات.
// sex: f أو m أو k (طفل) · pitch طبقة الصوت · look: لون البشرة والشعر والتسريحة والقميص وما يلبسه
window.Cast = {
  Karim: { ar: 'كريم', sex: 'm', pitch: .9, look: { skin: '#e0ab82', hair: '#2a1d18', style: 'short', shirt: '#2f6fb0', beard: 1 } },
  Omar: { ar: 'عمر', sex: 'm', pitch: .82, look: { skin: '#c98d62', hair: '#1f1613', style: 'curly', shirt: '#3f8f6b', glasses: 1 } },
  Hala: { ar: 'هالة', sex: 'f', pitch: 1.1, look: { skin: '#e6b48f', hair: '#4a2a1c', style: 'long', shirt: '#7a3f8f' } },
  Salma: { ar: 'سلمى', sex: 'f', pitch: 1.2, look: { skin: '#edc09c', hair: '#241815', style: 'bun', shirt: '#d1495b' } },
  Rana: { ar: 'رنا', sex: 'f', pitch: 1.02, look: { skin: '#d79b72', hair: '#6b3a1e', style: 'bob', shirt: '#1f8a8a' } },
  Bia: { ar: 'بيا', sex: 'f', pitch: 1.15, look: { skin: '#8a5a3c', hair: '#2b1a14', style: 'afro', shirt: '#f4b91a' } },
  Guto: { ar: 'غوتو', sex: 'm', pitch: 1.05, look: { skin: '#f0c4a4', hair: '#b5652b', style: 'spiky', shirt: '#e07a2f' } },
  Lucas: { ar: 'لوكاس', sex: 'm', pitch: .95, look: { skin: '#a86f48', hair: '#1c1411', style: 'short', shirt: '#5a8f3c' } },
  Ana: { ar: 'آنا', sex: 'f', pitch: 1.06, look: { skin: '#f3cbb0', hair: '#c98a3c', style: 'long', shirt: '#3d7ec2' } },
  Pedro: { ar: 'بيدرو', sex: 'k', pitch: 1.5, look: { skin: '#f0c4a4', hair: '#9a5a2a', style: 'spiky', shirt: '#e0483e', kid: 1 } },
  Helena: { ar: 'هيلينا', sex: 'f', pitch: .96, look: { skin: '#dba27a', hair: '#8d8a88', style: 'bun', shirt: '#4d5fa8', glasses: 1 } },
  Tiago: { ar: 'تياغو', sex: 'm', pitch: 1, look: { skin: '#8a5a3c', hair: '#1c1411', style: 'curly', shirt: '#8a4fbf' } },
  Sérgio: { ar: 'سيرجيو', sex: 'm', pitch: .8, look: { skin: '#edc09c', hair: '#5b4636', style: 'short', shirt: '#e9eef4', blazer: '#46566b', mustache: '#5b4636' } },
  Renata: { ar: 'ريناتا', sex: 'f', pitch: 1, look: { skin: '#dba27a', hair: '#1d1b22', style: 'bob', shirt: '#8d2f45', glasses: 1, blazer: '#2b3040' } },
  Júlia: { ar: 'جوليا', sex: 'f', pitch: 1.1, look: { skin: '#f0c4a4', hair: '#7a3b1d', style: 'bun', shirt: '#123f6d', scarf: '#f4b91a' } },
  Daniel: { ar: 'دانيال', sex: 'm', pitch: .92, look: { skin: '#e6b48f', hair: '#3a2a20', style: 'curly', shirt: '#2c7a62' } },
  'Seu Zé': { ar: 'العم زي', sex: 'm', pitch: .75, look: { skin: '#b97a50', hair: '#e8e4dc', style: 'hat', shirt: '#c8452f', mustache: '#e8e4dc', apron: '#f2ead8' } },
  'Seu João': { ar: 'السيد جواو', sex: 'm', pitch: .7, look: { skin: '#8a5a3c', hair: '#d9d6d0', style: 'short', shirt: '#3c6b8f', mustache: '#d9d6d0' } },
  'Dona Lourdes': { ar: 'السيدة لورديس', sex: 'f', pitch: .88, look: { skin: '#edc09c', hair: '#dedbd6', style: 'bun', shirt: '#9c5aa0', glasses: 1 } },
  'Dona Lúcia': { ar: 'السيدة لوسيا', sex: 'f', pitch: .9, look: { skin: '#a86f48', hair: '#cfcac4', style: 'bob', shirt: '#c2476b' } },
  Você: { ar: 'أنت', sex: 'm', pitch: .95, look: { skin: '#dba27a', hair: '#2a1d18', style: 'short', shirt: '#0a6b4a' } },
  Médica: { ar: 'الطبيبة', sex: 'f', pitch: 1, look: { skin: '#c98d62', hair: '#241815', style: 'bun', shirt: '#4f9fb8', coat: 1 } },
  Médico: { ar: 'الطبيب', sex: 'm', pitch: .85, look: { skin: '#edc09c', hair: '#5b4636', style: 'short', shirt: '#4f9fb8', coat: 1, glasses: 1 } },
  Enfermeira: { ar: 'الممرضة', sex: 'f', pitch: 1.1, look: { skin: '#8a5a3c', hair: '#1c1411', style: 'bun', shirt: '#3aa6a0' } },
  Mecânico: { ar: 'الميكانيكي', sex: 'm', pitch: .78, look: { skin: '#a86f48', hair: '#1c1411', style: 'cap', shirt: '#34506e', beard: 1 } },
  Policial: { ar: 'الشرطي', sex: 'm', pitch: .78, look: { skin: '#c98d62', hair: '#1f2c44', style: 'cap', shirt: '#2b3f63' } },
  Garçom: { ar: 'النادل', sex: 'm', pitch: .95, look: { skin: '#e6b48f', hair: '#1c1411', style: 'short', shirt: '#f4f2ec', apron: '#2b2b30' } },
  Motorista: { ar: 'السائق', sex: 'm', pitch: .8, look: { skin: '#b97a50', hair: '#2f3b46', style: 'cap', shirt: '#6a7f3a', mustache: '#2a1d18' } }
};
// أسماء الأدوار التي ليست شخصيات ثابتة
window.CastRoles = { Atendente: ['f', 'الموظفة'], Recepção: ['f', 'الاستقبال'], Recepcionista: ['f', 'موظفة الاستقبال'], Moça: ['f', 'شابة'], 'Moça do caixa': ['f', 'موظفة الصندوق'], Vendedora: ['f', 'البائعة'], Vendedor: ['m', 'البائع'], Secretária: ['f', 'السكرتيرة'], Doutora: ['f', 'الطبيبة'], Professora: ['f', 'المعلمة'], Gerente: ['m', 'المدير'], Diretora: ['f', 'المديرة'], Chefe: ['m', 'المدير'], Corretor: ['m', 'السمسار'], Corretora: ['f', 'السمسارة'], Cabeleireira: ['f', 'المصففة'], Farmacêutico: ['m', 'الصيدلي'], Funcionário: ['m', 'الموظف'], Funcionária: ['f', 'الموظفة'], Passageira: ['f', 'راكبة'], Entrevistadora: ['f', 'المحاوِرة'], Editora: ['f', 'المحررة'], Estudante: ['f', 'الطالبة'], Músico: ['m', 'الموسيقي'], Porteiro: ['m', 'البواب'], Senhora: ['f', 'سيدة'], Senhor: ['m', 'رجل'], Ela: ['f', 'هي'], Ele: ['m', 'هو'], Pai: ['m', 'الأب'], Vó: ['f', 'الجدة'], Vizinha: ['f', 'الجارة'], Vizinho: ['m', 'الجار'], Nádia: ['f', 'نادية'], Samir: ['m', 'سمير'], Tarek: ['m', 'طارق'], Edi: ['m', 'إيدي'], Raul: ['m', 'راؤول'], Carla: ['f', 'كارلا'], Zeca: ['m', 'زيكا'], Joana: ['f', 'جوانا'], Pierre: ['m', 'بيير'], Mateus: ['m', 'ماتيوس'], Rui: ['m', 'روي'], 'Dona Tina': ['f', 'السيدة تينا'], 'Madame Zuleica': ['f', 'مدام زوليكا'], Encanador: ['m', 'السباك'], Instrutora: ['f', 'المدربة'], Voluntária: ['f', 'المتطوعة'], Examinadora: ['f', 'الممتحِنة'], Todos: ['a', 'الجميع'] };
