const CATEGORIES = [
  { key: 'layout', label: '基础布局' },
  { key: 'flex', label: '弹性布局' },
  { key: 'scroll', label: '滚动视图' },
  { key: 'input', label: '输入与按钮' },
  { key: 'display', label: '展示组件' },
  { key: 'nav', label: '导航结构' },
  { key: 'async', label: '异步构建' },
  { key: 'animation', label: '动画与变换' },
  { key: 'feedback', label: '反馈与弹层' },
  { key: 'other', label: '工具与其他' },
];

const components = [
  // ── 基础布局 ──
  {
    id: 'Text', label: '文本', category: 'layout',
    desc: '显示一行或多行文本，支持样式、对齐与溢出处理。',
    props: ['data', 'style', 'maxLines', 'overflow', 'textAlign', 'textScaleFactor'],
    code: "Text('Hello Flutter', style: TextStyle(fontSize: 18))",
    demoScene: '用于标题、正文、标签等所有文字展示场景。',
    demoBody: `Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: const [
          Text('默认文本样式'),
          SizedBox(height: 12),
          Text('大号加粗标题', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),
          SizedBox(height: 12),
          Text('居中对齐', textAlign: TextAlign.center),
          SizedBox(height: 12),
          Text(
            '这是一段很长的文本，设置 maxLines 与 overflow 后超出部分会显示省略号...',
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
          ),
        ],
      )`,
    demoNotes: ['纯展示组件，无状态', '样式优先使用 Theme.of(context).textTheme', '无障碍场景建议设置 semanticsLabel'],
  },
  {
    id: 'RichText', label: '富文本', category: 'layout',
    desc: '富文本，支持多种 TextSpan 混排样式。',
    props: ['text', 'textAlign', 'maxLines', 'overflow'],
    code: "RichText(text: TextSpan(text: 'Hello ', children: [TextSpan(text: 'Flutter')]))",
    demoScene: '同一段落内需要多种颜色、字号、点击链接时使用。',
    demoBody: `RichText(
        text: TextSpan(
          style: DefaultTextStyle.of(context).style,
          children: const [
            TextSpan(text: '我已阅读并同意 '),
            TextSpan(text: '用户协议', style: TextStyle(color: Colors.blue, decoration: TextDecoration.underline)),
            TextSpan(text: ' 和 '),
            TextSpan(text: '隐私政策', style: TextStyle(color: Colors.blue, decoration: TextDecoration.underline)),
          ],
        ),
      )`,
    demoNotes: ['必须提供根 TextSpan 的 style 或继承 DefaultTextStyle', '可嵌套 WidgetSpan 插入小组件'],
  },
  {
    id: 'Container', label: '容器', category: 'layout',
    desc: '通用容器，可设置尺寸、边距、装饰与对齐。',
    props: ['width', 'height', 'padding', 'margin', 'decoration', 'alignment', 'child'],
    code: 'Container(padding: EdgeInsets.all(16), child: Text("Container"))',
    demoScene: '需要背景色、圆角、边框、固定尺寸时使用。',
    demoBody: `Container(
        width: double.infinity,
        padding: const EdgeInsets.all(20),
        decoration: BoxDecoration(
          gradient: LinearGradient(colors: [Colors.indigo.shade400, Colors.purple.shade400]),
          borderRadius: BorderRadius.circular(16),
          boxShadow: [BoxShadow(color: Colors.black26, blurRadius: 8, offset: Offset(0, 4))],
        ),
        child: const Text('带渐变背景的容器', style: TextStyle(color: Colors.white, fontSize: 16)),
      )`,
    demoNotes: ['同时设置 color 与 decoration 时 color 会被 decoration 覆盖', '无 child 时可作占位块'],
  },
  {
    id: 'Padding', label: '内边距', category: 'layout',
    desc: '为子组件添加内边距。',
    props: ['padding', 'child'],
    code: 'Padding(padding: EdgeInsets.all(16), child: Text("Padding"))',
    demoScene: '给子组件增加内边距，不影响兄弟组件布局。',
    demoBody: `Container(
        color: Colors.grey.shade200,
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
          child: Container(
            color: Colors.white,
            padding: const EdgeInsets.all(12),
            child: const Text('灰色区域是 Padding 撑出的空间'),
          ),
        ),
      )`,
    demoNotes: ['等价于在 child 外包一层带 padding 的容器', '常用 EdgeInsets.symmetric / only / fromLTRB'],
  },
  {
    id: 'Center', label: '居中', category: 'layout',
    desc: '将子组件在可用空间内居中。',
    props: ['child', 'widthFactor', 'heightFactor'],
    code: 'Center(child: Text("居中内容"))',
    demoScene: '页面或区域内水平垂直居中展示内容。',
    demoBody: `SizedBox(
        height: 160,
        width: double.infinity,
        child: Container(
          color: Colors.blue.shade50,
          child: const Center(child: Text('我在父组件正中央')),
        ),
      )`,
    demoNotes: ['父组件需有明确高度才能看出垂直居中效果'],
  },
  {
    id: 'Align', label: '对齐', category: 'layout',
    desc: '按 alignment 对齐子组件。',
    props: ['alignment', 'child', 'widthFactor', 'heightFactor'],
    code: 'Align(alignment: Alignment.bottomRight, child: Icon(Icons.star))',
    demoScene: '需要靠角落、靠边对齐而非居中时使用。',
    demoBody: `SizedBox(
        height: 120,
        width: double.infinity,
        child: Container(
          color: Colors.amber.shade50,
          child: Align(
            alignment: Alignment.bottomRight,
            child: Container(
              margin: const EdgeInsets.all(12),
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
              decoration: BoxDecoration(color: Colors.amber, borderRadius: BorderRadius.circular(8)),
              child: const Text('右下角标签'),
            ),
          ),
        ),
      )`,
    demoNotes: ['Alignment(-1,-1) 左上，(1,1) 右下', '可配合 widthFactor 缩小对齐区域'],
  },
  {
    id: 'SizedBox', label: '固定尺寸', category: 'layout',
    desc: '固定宽高的占位或包裹容器。',
    props: ['width', 'height', 'child'],
    code: 'SizedBox(height: 20)',
    demoScene: '组件间距、固定按钮尺寸、限制子组件大小。',
    demoBody: `Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('上方内容'),
          const SizedBox(height: 16),
          SizedBox(
            width: double.infinity,
            height: 48,
            child: ElevatedButton(onPressed: () {}, child: const Text('全宽按钮')),
          ),
          const SizedBox(width: 12, height: 12),
          const Text('SizedBox 也可仅作垂直/水平间距'),
        ],
      )`,
    demoNotes: ['无 child 时相当于空白占位', '比 Container 更轻量'],
  },
  {
    id: 'AspectRatio', label: '宽高比', category: 'layout',
    desc: '按宽高比布局子组件，常用于图片/视频区域。',
    props: ['aspectRatio', 'child'],
    code: 'AspectRatio(aspectRatio: 16/9, child: Container(color: Colors.grey))',
    demoScene: '封面图、视频播放器、卡片封面保持固定比例。',
    demoBody: `Column(
        children: [
          AspectRatio(
            aspectRatio: 16 / 9,
            child: Container(
              decoration: BoxDecoration(
                color: Colors.grey.shade300,
                borderRadius: BorderRadius.circular(12),
              ),
              child: const Center(child: Icon(Icons.play_circle_outline, size: 48)),
            ),
          ),
          const SizedBox(height: 8),
          const Text('16:9 视频封面区域', style: TextStyle(color: Colors.grey)),
        ],
      )`,
    demoNotes: ['aspectRatio = 宽 / 高', '父级宽度确定后高度自动计算'],
  },
  {
    id: 'FittedBox', label: '自适应缩放', category: 'layout',
    desc: '缩放子组件以适应父约束。',
    props: ['fit', 'alignment', 'child'],
    code: "FittedBox(fit: BoxFit.scaleDown, child: Text('缩放', style: TextStyle(fontSize: 40)))",
    demoScene: '文字或图标超出父容器时自动缩小以适应。',
    demoBody: `Container(
        width: 120,
        padding: const EdgeInsets.all(8),
        color: Colors.teal.shade50,
        child: FittedBox(
          fit: BoxFit.scaleDown,
          child: const Text('这段文字会自动缩小以适应宽度', style: TextStyle(fontSize: 24)),
        ),
      )`,
    demoNotes: ['常用 BoxFit.scaleDown 防止溢出', 'scaleDown 只缩小不放大'],
  },
  {
    id: 'SafeArea', label: '安全区域', category: 'layout',
    desc: '避开刘海、状态栏、底部横条等系统 UI 区域。',
    props: ['child', 'top', 'bottom', 'left', 'right'],
    code: 'SafeArea(child: Text("安全区域内"))',
    demoScene: '全屏页面、自定义 AppBar 时避免内容被系统栏遮挡。',
    demoBody: `Container(
        color: Colors.indigo,
        child: SafeArea(
          child: Container(
            width: double.infinity,
            padding: const EdgeInsets.all(16),
            color: Colors.white,
            child: const Text('内容不会被刘海和底部横条遮挡'),
          ),
        ),
      )`,
    demoNotes: ['Scaffold body 默认已处理安全区', '可单独关闭某一边：SafeArea(top: false)'],
  },

  // ── 弹性布局 ──
  {
    id: 'Row', label: '水平布局', category: 'flex',
    desc: '水平方向排列子组件。',
    props: ['children', 'mainAxisAlignment', 'crossAxisAlignment', 'mainAxisSize'],
    code: "Row(children: [Text('左'), Text('右')])",
    demoScene: '工具栏、列表行左右分布、图标+文字横排。',
    demoBody: `Row(
        children: [
          const Icon(Icons.location_on, color: Colors.red),
          const SizedBox(width: 8),
          const Expanded(child: Text('北京市朝阳区某某路 100 号')),
          TextButton(onPressed: () {}, child: const Text('导航')),
        ],
      )`,
    demoNotes: ['子组件过多会溢出，需 Expanded/Flexible 或 SingleChildScrollView', 'mainAxisAlignment 控制主轴（水平）对齐'],
  },
  {
    id: 'Column', label: '垂直布局', category: 'flex',
    desc: '垂直方向排列子组件。',
    props: ['children', 'mainAxisAlignment', 'crossAxisAlignment', 'mainAxisSize'],
    code: "Column(children: [Text('标题'), Text('副标题')])",
    demoScene: '表单、卡片内容、页面主体垂直堆叠。',
    demoBody: `Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: const [
          Text('商品名称', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          SizedBox(height: 4),
          Text('¥ 199.00', style: TextStyle(fontSize: 22, color: Colors.red)),
          SizedBox(height: 8),
          Text('包邮 · 7天无理由退货', style: TextStyle(color: Colors.grey)),
        ],
      )`,
    demoNotes: ['默认垂直方向主轴', 'crossAxisAlignment.start 让子项左对齐'],
  },
  {
    id: 'Stack', label: '层叠布局', category: 'flex',
    desc: '层叠布局，后添加的组件在上层。',
    props: ['children', 'alignment', 'fit', 'clipBehavior'],
    code: 'Stack(children: [Container(...), Icon(Icons.play)])',
    demoScene: '封面图+播放按钮、头像角标、背景装饰。',
    demoBody: `Stack(
        alignment: Alignment.center,
        children: [
          Container(
            width: double.infinity,
            height: 140,
            decoration: BoxDecoration(
              color: Colors.blue.shade100,
              borderRadius: BorderRadius.circular(12),
            ),
          ),
          const Icon(Icons.play_circle_fill, size: 56, color: Colors.white),
          Positioned(
            top: 8, right: 8,
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
              decoration: BoxDecoration(color: Colors.black54, borderRadius: BorderRadius.circular(6)),
              child: const Text('03:24', style: TextStyle(color: Colors.white, fontSize: 12)),
            ),
          ),
        ],
      )`,
    demoNotes: ['Positioned 可精确定位子组件', 'clipBehavior 控制是否裁剪溢出'],
  },
  {
    id: 'Wrap', label: '自动换行', category: 'flex',
    desc: '自动换行的流式布局。',
    props: ['children', 'spacing', 'runSpacing', 'alignment'],
    code: "Wrap(spacing: 8, children: [Chip(label: Text('Tag'))])",
    demoScene: '标签云、筛选条件、不定数量短项横排换行。',
    demoBody: `Wrap(
        spacing: 8,
        runSpacing: 8,
        children: ['Flutter', 'Dart', 'Widget', 'Riverpod', '布局', '动画', '网络']
            .map((t) => Chip(label: Text(t), backgroundColor: Colors.indigo.shade50))
            .toList(),
      )`,
    demoNotes: ['比 Row 更适合数量不确定的标签', 'spacing 水平间距，runSpacing 行间距'],
  },
  {
    id: 'Expanded', label: '弹性扩展', category: 'flex',
    desc: '在 Flex（Row/Column）中占据剩余空间。',
    props: ['child', 'flex'],
    code: "Expanded(child: Text('占满剩余'))",
    demoScene: 'Row 中让文本占满中间区域，防止溢出。',
    demoBody: `Row(
        children: [
          const CircleAvatar(child: Text('A')),
          const SizedBox(width: 12),
          const Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('张三', style: TextStyle(fontWeight: FontWeight.bold)),
                Text('这是一条很长的消息预览，Expanded 让它占据中间所有空间...', overflow: TextOverflow.ellipsis),
              ],
            ),
          ),
          const Text('12:30', style: TextStyle(color: Colors.grey, fontSize: 12)),
        ],
      )`,
    demoNotes: ['必须放在 Row/Column/Flex 内', 'flex 默认为 1，多个 Expanded 按比例分配'],
  },
  {
    id: 'Flexible', label: '弹性收缩', category: 'flex',
    desc: '类似 Expanded，但可不撑满剩余空间。',
    props: ['child', 'flex', 'fit'],
    code: "Flexible(child: Text('可收缩'))",
    demoScene: '长文本需要收缩而非强制撑满时使用。',
    demoBody: `Row(
        children: [
          Flexible(
            flex: 2,
            child: Text('可收缩的长文本内容，不会把右侧按钮挤出去', overflow: TextOverflow.ellipsis),
          ),
          const SizedBox(width: 8),
          ElevatedButton(onPressed: () {}, child: const Text('发送')),
        ],
      )`,
    demoNotes: ['FlexFit.loose 为默认，子组件可小于剩余空间', '与 Expanded（tight）的区别在于是否强制填满'],
  },

  // ── 滚动视图 ──
  {
    id: 'ListView', label: '列表', category: 'scroll',
    desc: '可滚动列表，支持 builder 懒加载。',
    props: ['children', 'itemBuilder', 'itemCount', 'scrollDirection', 'shrinkWrap', 'physics'],
    code: 'ListView.builder(itemCount: 10, itemBuilder: (c,i) => ListTile(title: Text("$i")))',
    demoScene: '联系人列表、消息列表、设置项等长列表。',
    demoBody: `ListView.separated(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        itemCount: 5,
        separatorBuilder: (_, __) => const Divider(height: 1),
        itemBuilder: (context, index) => ListTile(
          leading: CircleAvatar(child: Text('\${index + 1}')),
          title: Text('列表项 \${index + 1}'),
          subtitle: Text('副标题说明 \${index + 1}'),
          trailing: const Icon(Icons.chevron_right),
        ),
      )`,
    demoNotes: ['嵌套滚动时设 shrinkWrap: true + NeverScrollableScrollPhysics', '大数据量务必用 builder 懒加载'],
  },
  {
    id: 'GridView', label: '网格', category: 'scroll',
    desc: '网格滚动布局。',
    props: ['gridDelegate', 'children', 'padding', 'shrinkWrap'],
    code: 'GridView.count(crossAxisCount: 2, children: [...])',
    demoScene: '相册、商品宫格、图标面板。',
    demoBody: `GridView.builder(
        shrinkWrap: true,
        physics: const NeverScrollableScrollPhysics(),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 2,
          crossAxisSpacing: 12,
          mainAxisSpacing: 12,
          childAspectRatio: 1.2,
        ),
        itemCount: 6,
        itemBuilder: (_, i) => Card(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [Icon(Icons.image, size: 32, color: Colors.indigo.shade300), Text('项目 $i')],
          ),
        ),
      )`,
    demoNotes: ['crossAxisCount 控制列数', 'childAspectRatio = 宽/高'],
  },
  {
    id: 'SingleChildScrollView', label: '单页滚动', category: 'scroll',
    desc: '单子组件垂直/水平滚动容器。',
    props: ['child', 'scrollDirection', 'physics', 'padding'],
    code: 'SingleChildScrollView(child: Column(children: [...]))',
    demoScene: '表单页、内容超出一屏时整体滚动。',
    demoBody: `SingleChildScrollView(
        child: Column(
          children: List.generate(
            8,
            (i) => Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: ListTile(
                tileColor: Colors.grey.shade100,
                title: Text('可滚动区块 \${i + 1}'),
              ),
            ),
          ),
        ),
      )`,
    demoNotes: ['适合内容量有限的页面', '无限列表请用 ListView.builder'],
  },
  {
    id: 'CustomScrollView', label: 'Sliver 滚动', category: 'scroll',
    desc: '组合 Sliver 的高级滚动视图。',
    props: ['slivers', 'controller', 'physics'],
    code: 'CustomScrollView(slivers: [SliverAppBar(...), SliverList(...)])',
    demoScene: '折叠顶栏、混合列表+网格的复杂滚动页面。',
    demo: `import 'package:flutter/material.dart';

void main() => runApp(const _DemoApp());

class _DemoApp extends StatelessWidget {
  const _DemoApp();
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        body: CustomScrollView(
          slivers: [
            const SliverAppBar(
              pinned: true,
              expandedHeight: 160,
              flexibleSpace: FlexibleSpaceBar(title: Text('CustomScrollView')),
            ),
            SliverPadding(
              padding: const EdgeInsets.all(16),
              sliver: SliverList(
                delegate: SliverChildBuilderDelegate(
                  (context, index) => Card(
                    margin: const EdgeInsets.only(bottom: 12),
                    child: ListTile(title: Text('Sliver 列表项 $index')),
                  ),
                  childCount: 12,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}`,
    demoScene: '需要 SliverAppBar 折叠、多 Sliver 组合时使用。',
    demoNotes: ['SliverGrid / SliverToBoxAdapter 可混用', '是构建复杂滚动页的首选'],
  },
  {
    id: 'PageView', label: '分页滑动', category: 'scroll',
    desc: '分页滑动视图，常用于引导页或轮播。',
    props: ['children', 'controller', 'onPageChanged', 'itemCount'],
    code: 'PageView(children: [Page1(), Page2()])',
    demoScene: '引导页、Banner 轮播、Tab 内容切换。',
    demoState: `  final _controller = PageController();
  int _page = 0;`,
    demoMethods: `
  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }`,
    demoBody: `Column(
        children: [
          SizedBox(
            height: 180,
            child: PageView(
              controller: _controller,
              onPageChanged: (i) => setState(() => _page = i),
              children: [
                _banner('第一页', Colors.indigo),
                _banner('第二页', Colors.teal),
                _banner('第三页', Colors.orange),
              ],
            ),
          ),
          const SizedBox(height: 12),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: List.generate(3, (i) => Container(
              margin: const EdgeInsets.symmetric(horizontal: 4),
              width: 8, height: 8,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: _page == i ? Colors.indigo : Colors.grey.shade300,
              ),
            )),
          ),
        ],
      )`,
    demoNotes: ['记得 dispose PageController', '可配合 PageView.builder 懒加载'],
  },
  {
    id: 'RefreshIndicator', label: '下拉刷新', category: 'scroll',
    desc: '下拉刷新包裹可滚动组件。',
    props: ['onRefresh', 'child', 'color'],
    code: 'RefreshIndicator(onRefresh: () async {...}, child: ListView(...))',
    demoScene: '列表下拉刷新、Feed 流更新。',
    demoState: `  final List<String> _items = List.generate(8, (i) => '数据项 \${i + 1}');`,
    demoMethods: `
  Future<void> _onRefresh() async {
    await Future.delayed(const Duration(seconds: 1));
    setState(() => _items.insert(0, '新数据 \${DateTime.now().second}'));
  }`,
    demoBody: `RefreshIndicator(
        onRefresh: _onRefresh,
        child: ListView.builder(
          itemCount: _items.length,
          itemBuilder: (_, i) => ListTile(title: Text(_items[i])),
        ),
      )`,
    demoNotes: ['child 必须可滚动', 'onRefresh 需返回 Future'],
  },

  // ── 输入与按钮 ──
  {
    id: 'TextField', label: '输入框', category: 'input',
    desc: '文本输入框。',
    props: ['controller', 'decoration', 'keyboardType', 'onChanged', 'obscureText', 'maxLines'],
    code: "TextField(decoration: InputDecoration(labelText: '邮箱'))",
    demoScene: '登录、搜索、表单填写。',
    demoState: `  final _controller = TextEditingController();
  String _value = '';`,
    demoMethods: `
  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }`,
    demoBody: `Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          TextField(
            controller: _controller,
            decoration: const InputDecoration(
              labelText: '邮箱',
              hintText: 'name@example.com',
              prefixIcon: Icon(Icons.email_outlined),
              border: OutlineInputBorder(),
            ),
            keyboardType: TextInputType.emailAddress,
            onChanged: (v) => setState(() => _value = v),
          ),
          const SizedBox(height: 12),
          Text('当前输入：$_value', style: TextStyle(color: Colors.grey.shade600)),
        ],
      )`,
    demoNotes: ['TextEditingController 需 dispose', '密码框设 obscureText: true'],
  },
  {
    id: 'ElevatedButton', label: '凸起按钮', category: 'input',
    desc: 'Material 凸起主按钮。',
    props: ['onPressed', 'child', 'style'],
    code: "ElevatedButton(onPressed: () {}, child: Text('确认'))",
    demoScene: '主操作：提交、确认、购买。',
    demoBody: `Row(
        children: [
          ElevatedButton(onPressed: () {}, child: const Text('默认')),
          const SizedBox(width: 12),
          ElevatedButton.icon(
            onPressed: () {},
            icon: const Icon(Icons.check),
            label: const Text('带图标'),
          ),
          const SizedBox(width: 12),
          ElevatedButton(onPressed: null, child: const Text('禁用')),
        ],
      )`,
    demoNotes: ['onPressed 为 null 时自动禁用样式', '主操作建议全宽 + 固定高度'],
  },
  {
    id: 'OutlinedButton', label: '描边按钮', category: 'input',
    desc: '描边按钮，适合次要操作。',
    props: ['onPressed', 'child', 'style'],
    code: "OutlinedButton(onPressed: () {}, child: Text('取消'))",
    demoScene: '取消、返回、次要选项。',
    demoBody: `Wrap(
        spacing: 12,
        children: [
          OutlinedButton(onPressed: () {}, child: const Text('取消')),
          OutlinedButton.icon(
            onPressed: () {},
            icon: const Icon(Icons.share_outlined),
            label: const Text('分享'),
          ),
        ],
      )`,
    demoNotes: ['视觉权重低于 ElevatedButton', '可与主按钮并排使用'],
  },
  {
    id: 'TextButton', label: '文字按钮', category: 'input',
    desc: '文字按钮，适合轻量操作。',
    props: ['onPressed', 'child', 'style'],
    code: "TextButton(onPressed: () {}, child: Text('了解更多'))",
    demoScene: '链接式操作、对话框取消、辅助入口。',
    demoBody: `Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text('已有账号？'),
          TextButton(onPressed: () {}, child: const Text('立即登录')),
        ],
      )`,
    demoNotes: ['padding 较小，适合嵌入文本行', '可设 style 改变颜色'],
  },
  {
    id: 'IconButton', label: '图标按钮', category: 'input',
    desc: '图标按钮。',
    props: ['onPressed', 'icon', 'tooltip', 'color'],
    code: "IconButton(onPressed: () {}, icon: Icon(Icons.favorite))",
    demoScene: 'AppBar 操作、收藏、分享、关闭。',
    demoBody: `Row(
        children: [
          IconButton(onPressed: () {}, icon: const Icon(Icons.favorite_border), tooltip: '收藏'),
          IconButton(onPressed: () {}, icon: const Icon(Icons.share), tooltip: '分享'),
          IconButton(onPressed: () {}, icon: const Icon(Icons.more_vert), tooltip: '更多'),
        ],
      )`,
    demoNotes: ['建议设置 tooltip 提升无障碍', '可配合 Badge 显示角标'],
  },
  {
    id: 'FloatingActionButton', label: '悬浮按钮', category: 'input',
    desc: '悬浮操作按钮，常放在 Scaffold 右下角。',
    props: ['onPressed', 'child', 'backgroundColor', 'tooltip'],
    code: 'FloatingActionButton(onPressed: () {}, child: Icon(Icons.add))',
    demoScene: '新建、发布、主快捷操作。',
    demoBody: `Center(
        child: FloatingActionButton.extended(
          onPressed: () {},
          icon: const Icon(Icons.add),
          label: const Text('新建'),
        ),
      )`,
    demoNotes: ['通常放在 Scaffold.floatingActionButton', 'extended 变体可带文字'],
  },
  {
    id: 'Switch', label: '开关', category: 'input',
    desc: '开关切换控件。',
    props: ['value', 'onChanged', 'activeColor'],
    code: 'Switch(value: isOn, onChanged: (v) => setState(() => isOn = v))',
    demoScene: '设置项开关：通知、深色模式、隐私选项。',
    demoState: '  bool _notifications = true;\n  bool _darkMode = false;',
    demoBody: `Column(
        children: [
          SwitchListTile(
            title: const Text('推送通知'),
            value: _notifications,
            onChanged: (v) => setState(() => _notifications = v),
          ),
          SwitchListTile(
            title: const Text('深色模式'),
            value: _darkMode,
            onChanged: (v) => setState(() => _darkMode = v),
          ),
        ],
      )`,
    demoNotes: ['onChanged 为 null 时禁用', 'SwitchListTile 是常用组合'],
  },
  {
    id: 'Checkbox', label: '复选框', category: 'input',
    desc: '复选框。',
    props: ['value', 'onChanged', 'tristate'],
    code: 'Checkbox(value: checked, onChanged: (v) => setState(...))',
    demoScene: '多选列表、协议勾选。',
    demoState: '  bool _agreed = false;',
    demoBody: `CheckboxListTile(
        title: const Text('我已阅读并同意用户协议'),
        value: _agreed,
        onChanged: (v) => setState(() => _agreed = v ?? false),
        controlAffinity: ListTileControlAffinity.leading,
      )`,
    demoNotes: ['tristate: true 支持 null 中间态', '表单提交前校验勾选状态'],
  },
  {
    id: 'Slider', label: '滑块', category: 'input',
    desc: '滑块选择数值。',
    props: ['value', 'min', 'max', 'onChanged', 'divisions'],
    code: 'Slider(value: v, min: 0, max: 100, onChanged: (v) => setState(...))',
    demoScene: '音量、亮度、价格区间、进度调节。',
    demoState: '  double _volume = 50;',
    demoBody: `Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('音量：\${_volume.round()}%'),
          Slider(
            value: _volume,
            min: 0,
            max: 100,
            divisions: 20,
            label: '\${_volume.round()}',
            onChanged: (v) => setState(() => _volume = v),
          ),
        ],
      )`,
    demoNotes: ['divisions 可显示刻度', '可用 RangeSlider 选择区间'],
  },
  {
    id: 'GestureDetector', label: '手势检测', category: 'input',
    desc: '手势检测：点击、长按、拖拽等。',
    props: ['onTap', 'onLongPress', 'onDoubleTap', 'onPanUpdate', 'child'],
    code: 'GestureDetector(onTap: () {}, child: Container(...))',
    demoScene: '自定义点击区域、卡片点击、拖拽交互。',
    demoState: "  String _log = '等待手势...';",
    demoBody: `Column(
        children: [
          GestureDetector(
            onTap: () => setState(() => _log = '单击'),
            onDoubleTap: () => setState(() => _log = '双击'),
            onLongPress: () => setState(() => _log = '长按'),
            child: Container(
              width: double.infinity,
              height: 120,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: Colors.blue.shade50,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: Colors.blue.shade200),
              ),
              child: const Text('点击 / 双击 / 长按我'),
            ),
          ),
          const SizedBox(height: 12),
          Text('事件：$_log'),
        ],
      )`,
    demoNotes: ['无视觉反馈，需配合 Container 样式', '需要水波纹用 InkWell'],
  },
  {
    id: 'InkWell', label: '水波纹点击', category: 'input',
    desc: '带水波纹效果的点击区域，需放在 Material 下。',
    props: ['onTap', 'child', 'borderRadius', 'splashColor'],
    code: 'InkWell(onTap: () {}, child: Padding(...))',
    demoScene: '列表项、卡片、自定义按钮的 Material 点击反馈。',
    demoBody: `Material(
        color: Colors.white,
        borderRadius: BorderRadius.circular(12),
        child: InkWell(
          onTap: () {},
          borderRadius: BorderRadius.circular(12),
          child: const Padding(
            padding: EdgeInsets.all(16),
            child: Row(
              children: [
                Icon(Icons.notifications_outlined),
                SizedBox(width: 12),
                Expanded(child: Text('消息通知')),
                Icon(Icons.chevron_right),
              ],
            ),
          ),
        ),
      )`,
    demoNotes: ['父级必须是 Material', 'borderRadius 与容器圆角保持一致'],
  },

  // ── 展示组件 ──
  {
    id: 'Icon', label: '图标', category: 'display',
    desc: 'Material 图标。',
    props: ['icon', 'size', 'color', 'semanticLabel'],
    code: 'Icon(Icons.home_outlined, size: 28, color: Colors.indigo)',
    demoScene: '导航、状态指示、按钮图标。',
    demoBody: `Wrap(
        spacing: 16,
        runSpacing: 16,
        children: const [
          Icon(Icons.home, size: 32),
          Icon(Icons.favorite, color: Colors.red, size: 32),
          Icon(Icons.settings, color: Colors.grey, size: 32),
          Icon(Icons.cloud_download, color: Colors.blue, size: 32),
        ],
      )`,
    demoNotes: ['使用 Icons 内置图标集', '可配合 IconTheme 统一尺寸颜色'],
  },
  {
    id: 'Image', label: '图片', category: 'display',
    desc: '显示网络、资源或内存图片。',
    props: ['image', 'fit', 'width', 'height', 'errorBuilder'],
    code: "Image.network('https://picsum.photos/400/300', fit: BoxFit.cover)",
    demoScene: '头像、封面、Banner 图片展示。',
    demoBody: `ClipRRect(
        borderRadius: BorderRadius.circular(12),
        child: Image.network(
          'https://picsum.photos/400/200',
          height: 160,
          width: double.infinity,
          fit: BoxFit.cover,
          loadingBuilder: (context, child, progress) {
            if (progress == null) return child;
            return Container(
              height: 160,
              alignment: Alignment.center,
              color: Colors.grey.shade200,
              child: CircularProgressIndicator(value: progress.expectedTotalBytes != null
                  ? progress.cumulativeBytesLoaded / progress.expectedTotalBytes!
                  : null),
            );
          },
          errorBuilder: (_, __, ___) => Container(
            height: 160,
            color: Colors.grey.shade200,
            child: const Icon(Icons.broken_image, size: 48),
          ),
        ),
      )`,
    demoNotes: ['网络图建议加 loadingBuilder / errorBuilder', '大图考虑 cached_network_image'],
  },
  {
    id: 'Card', label: '卡片', category: 'display',
    desc: 'Material 卡片容器。',
    props: ['child', 'elevation', 'shape', 'margin', 'color'],
    code: 'Card(child: ListTile(title: Text("标题")))',
    demoScene: '信息卡片、列表项分组、商品展示。',
    demoBody: `Card(
        elevation: 2,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            children: [
              CircleAvatar(backgroundColor: Colors.indigo.shade100, child: const Icon(Icons.fitness_center)),
              const SizedBox(width: 16),
              const Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('晨间瑜伽', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                    SizedBox(height: 4),
                    Text('20 分钟 · 初级', style: TextStyle(color: Colors.grey)),
                  ],
                ),
              ),
              const Icon(Icons.play_circle_outline, color: Colors.indigo),
            ],
          ),
        ),
      )`,
    demoNotes: ['默认带圆角和阴影', '可设 margin 控制外边距'],
  },
  {
    id: 'ListTile', label: '列表行', category: 'display',
    desc: '标准列表行：标题、副标题、图标。',
    props: ['title', 'subtitle', 'leading', 'trailing', 'onTap'],
    code: 'ListTile(title: Text("标题"), subtitle: Text("副标题"))',
    demoScene: '设置页、联系人、消息列表行。',
    demoBody: `Column(
        children: [
          ListTile(
            leading: const CircleAvatar(child: Text('张')),
            title: const Text('张三'),
            subtitle: const Text('在线'),
            trailing: const Icon(Icons.chevron_right),
            onTap: () {},
          ),
          const Divider(height: 1),
          ListTile(
            leading: Icon(Icons.language, color: Colors.indigo.shade400),
            title: const Text('语言'),
            subtitle: const Text('简体中文'),
            onTap: () {},
          ),
        ],
      )`,
    demoNotes: ['三行布局：leading / title+subtitle / trailing', 'onTap 需配合 Material 或 InkWell 有水波纹'],
  },
  {
    id: 'Chip', label: '标签', category: 'display',
    desc: '标签/筛选 Chip。',
    props: ['label', 'avatar', 'deleteIcon', 'onDeleted', 'backgroundColor'],
    code: "Chip(label: Text('Flutter'))",
    demoScene: '筛选标签、技能标签、可删除关键词。',
    demoBody: `Wrap(
        spacing: 8,
        children: [
          const Chip(label: Text('全部'), backgroundColor: Color(0xFFEEF2FF)),
          Chip(
            label: const Text('可删除'),
            deleteIcon: const Icon(Icons.close, size: 18),
            onDeleted: () {},
          ),
          const Chip(
            avatar: CircleAvatar(child: Text('F')),
            label: Text('Flutter'),
          ),
        ],
      )`,
    demoNotes: ['FilterChip 适合筛选场景', 'ActionChip 适合操作入口'],
  },
  {
    id: 'Divider', label: '分割线', category: 'display',
    desc: '分割线。',
    props: ['height', 'thickness', 'color', 'indent'],
    code: 'Divider(height: 24, thickness: 1)',
    demoScene: '列表分组、内容区块分隔。',
    demoBody: `Column(
        children: const [
          ListTile(title: Text('账号设置')),
          Divider(indent: 16, endIndent: 16),
          ListTile(title: Text('隐私设置')),
          Divider(indent: 16, endIndent: 16),
          ListTile(title: Text('关于我们')),
        ],
      )`,
    demoNotes: ['VerticalDivider 用于水平布局', 'indent/endIndent 控制左右缩进'],
  },
  {
    id: 'CircleAvatar', label: '圆形头像', category: 'display',
    desc: '圆形头像容器。',
    props: ['child', 'backgroundImage', 'radius', 'backgroundColor'],
    code: "CircleAvatar(radius: 24, child: Text('FF'))",
    demoScene: '用户头像、首字母占位、群组图标。',
    demoBody: `Row(
        children: [
          const CircleAvatar(radius: 28, backgroundColor: Colors.indigo, child: Text('FF', style: TextStyle(color: Colors.white))),
          const SizedBox(width: 12),
          CircleAvatar(
            radius: 28,
            backgroundImage: NetworkImage('https://i.pravatar.cc/100?img=3'),
          ),
          const SizedBox(width: 12),
          CircleAvatar(
            radius: 28,
            backgroundColor: Colors.grey.shade200,
            child: Icon(Icons.person, color: Colors.grey.shade600),
          ),
        ],
      )`,
    demoNotes: ['backgroundImage 与 child 二选一', 'radius 默认 20'],
  },
  {
    id: 'ClipRRect', label: '圆角裁剪', category: 'display',
    desc: '圆角裁剪子组件。',
    props: ['borderRadius', 'child', 'clipBehavior'],
    code: 'ClipRRect(borderRadius: BorderRadius.circular(16), child: Image.network(...))',
    demoScene: '圆角图片、圆角视频封面。',
    demoBody: `ClipRRect(
        borderRadius: BorderRadius.circular(20),
        child: Image.network(
          'https://picsum.photos/300/200',
          height: 140,
          width: double.infinity,
          fit: BoxFit.cover,
        ),
      )`,
    demoNotes: ['比 Container decoration 裁剪更直接', '也可用 ClipOval 做圆形'],
  },

  // ── 导航结构 ──
  {
    id: 'Scaffold', label: '页面骨架', category: 'nav',
    desc: 'Material 页面骨架：AppBar、Body、FAB 等。',
    props: ['appBar', 'body', 'drawer', 'bottomNavigationBar', 'floatingActionButton'],
    code: 'Scaffold(appBar: AppBar(...), body: Center(...))',
    demoScene: '几乎每个 Material 页面的根结构。',
    demo: `import 'package:flutter/material.dart';

void main() => runApp(const _DemoApp());

class _DemoApp extends StatelessWidget {
  const _DemoApp();
  @override
  Widget build(BuildContext context) {
    return MaterialApp(home: const _HomePage());
  }
}

class _HomePage extends StatelessWidget {
  const _HomePage();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Scaffold 示例')),
      drawer: Drawer(
        child: ListView(children: const [
          DrawerHeader(child: Text('侧边菜单')),
          ListTile(title: Text('首页')),
          ListTile(title: Text('设置')),
        ]),
      ),
      body: const Center(child: Text('页面主体内容')),
      floatingActionButton: FloatingActionButton(
        onPressed: () {},
        child: const Icon(Icons.add),
      ),
      bottomNavigationBar: BottomNavigationBar(
        items: const [
          BottomNavigationBarItem(icon: Icon(Icons.home), label: '首页'),
          BottomNavigationBarItem(icon: Icon(Icons.person), label: '我的'),
        ],
      ),
    );
  }
}`,
    demoScene: '组合 AppBar、Drawer、FAB、BottomBar 的完整页面结构。',
    demoNotes: ['一个页面通常只有一个 Scaffold', 'SnackBar 通过 ScaffoldMessenger 显示'],
  },
  {
    id: 'AppBar', label: '顶部栏', category: 'nav',
    desc: '顶部应用栏。',
    props: ['title', 'actions', 'leading', 'backgroundColor', 'elevation'],
    code: 'AppBar(title: Text("标题"), actions: [IconButton(...)])',
    demoScene: '页面标题、返回、搜索、更多操作。',
    demoBody: `Column(
        children: [
          AppBar(
            title: const Text('课程详情'),
            actions: [
              IconButton(onPressed: () {}, icon: const Icon(Icons.share_outlined)),
              IconButton(onPressed: () {}, icon: const Icon(Icons.more_vert)),
            ],
          ),
          const Expanded(child: Center(child: Text('页面内容区域'))),
        ],
      )`,
    demoNotes: ['放在 Scaffold.appBar 中', 'leading 默认为返回按钮（可 pop 时）'],
  },
  {
    id: 'BottomNavigationBar', label: '底部导航', category: 'nav',
    desc: '底部 Tab 导航栏。',
    props: ['items', 'currentIndex', 'onTap', 'type'],
    code: 'BottomNavigationBar(currentIndex: 0, items: [...], onTap: ...)',
    demoScene: 'App 主导航：首页、发现、我的等 Tab。',
    demoState: '  int _index = 0;',
    demoBody: `Column(
        children: [
          Expanded(
            child: Center(child: Text('当前 Tab：$_index')),
          ),
          BottomNavigationBar(
            currentIndex: _index,
            onTap: (i) => setState(() => _index = i),
            items: const [
              BottomNavigationBarItem(icon: Icon(Icons.home_outlined), activeIcon: Icon(Icons.home), label: '首页'),
              BottomNavigationBarItem(icon: Icon(Icons.explore_outlined), activeIcon: Icon(Icons.explore), label: '发现'),
              BottomNavigationBarItem(icon: Icon(Icons.person_outline), activeIcon: Icon(Icons.person), label: '我的'),
            ],
          ),
        ],
      )`,
    demoNotes: ['items 至少 2 个', '配合 IndexedStack 保留各 Tab 状态'],
  },
  {
    id: 'TabBar', label: '顶部标签', category: 'nav',
    desc: '顶部 Tab 切换栏，常配合 TabBarView。',
    props: ['tabs', 'controller', 'isScrollable', 'indicatorColor'],
    code: 'TabBar(tabs: [Tab(text: "推荐"), Tab(text: "关注")])',
    demoScene: '页面内二级分类切换。',
    demo: `import 'package:flutter/material.dart';

void main() => runApp(const _DemoApp());

class _DemoApp extends StatelessWidget {
  const _DemoApp();
  @override
  Widget build(BuildContext context) {
    return const MaterialApp(home: _TabDemoPage());
  }
}

class _TabDemoPage extends StatefulWidget {
  const _TabDemoPage();
  @override
  State<_TabDemoPage> createState() => _TabDemoPageState();
}

class _TabDemoPageState extends State<_TabDemoPage> with SingleTickerProviderStateMixin {
  late final TabController _tabController;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 3, vsync: this);
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('TabBar 示例'),
        bottom: TabBar(
          controller: _tabController,
          tabs: const [Tab(text: '推荐'), Tab(text: '关注'), Tab(text: '热门')],
        ),
      ),
      body: TabBarView(
        controller: _tabController,
        children: const [
          Center(child: Text('推荐内容')),
          Center(child: Text('关注内容')),
          Center(child: Text('热门内容')),
        ],
      ),
    );
  }
}`,
    demoScene: 'AppBar 下方 Tab 切换，配合 TabBarView 展示内容。',
    demoNotes: ['TabController 需 TickerProvider', 'TabBar 与 TabBarView 共用同一 controller'],
  },
  {
    id: 'Drawer', label: '侧边抽屉', category: 'nav',
    desc: '侧边抽屉菜单。',
    props: ['child', 'width', 'backgroundColor'],
    code: 'Drawer(child: ListView(children: [...]))',
    demoScene: '汉堡菜单、侧边导航、筛选面板。',
    demo: `import 'package:flutter/material.dart';

void main() => runApp(const _DemoApp());

class _DemoApp extends StatelessWidget {
  const _DemoApp();
  @override
  Widget build(BuildContext context) {
    return MaterialApp(home: const _DrawerDemoPage());
  }
}

class _DrawerDemoPage extends StatelessWidget {
  const _DrawerDemoPage();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Drawer 示例')),
      drawer: Drawer(
        child: ListView(
          padding: EdgeInsets.zero,
          children: [
            const DrawerHeader(
              decoration: BoxDecoration(color: Colors.indigo),
              child: Text('FunFitLand', style: TextStyle(color: Colors.white, fontSize: 24)),
            ),
            ListTile(
              leading: const Icon(Icons.home),
              title: const Text('首页'),
              onTap: () => Navigator.pop(context),
            ),
            ListTile(
              leading: const Icon(Icons.settings),
              title: const Text('设置'),
              onTap: () => Navigator.pop(context),
            ),
          ],
        ),
      ),
      body: const Center(child: Text('点击左上角打开 Drawer')),
    );
  }
}`,
    demoScene: '从左侧滑出的导航菜单。',
    demoNotes: ['通过 Scaffold.drawer 挂载', '点击项后通常 Navigator.pop 关闭'],
  },
  {
    id: 'Navigator', label: '路由导航', category: 'nav',
    desc: '页面路由栈管理。',
    props: ['push', 'pop', 'pushReplacement', 'popUntil'],
    code: 'Navigator.push(context, MaterialPageRoute(builder: (_) => NextPage()))',
    demoScene: '页面跳转、返回、替换当前页。',
    demo: `import 'package:flutter/material.dart';

void main() => runApp(const _DemoApp());

class _DemoApp extends StatelessWidget {
  const _DemoApp();
  @override
  Widget build(BuildContext context) {
    return MaterialApp(home: const _HomePage());
  }
}

class _HomePage extends StatelessWidget {
  const _HomePage();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Navigator 示例')),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => const _DetailPage()),
            );
          },
          child: const Text('跳转到详情页'),
        ),
      ),
    );
  }
}

class _DetailPage extends StatelessWidget {
  const _DetailPage();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('详情页')),
      body: Center(
        child: ElevatedButton(
          onPressed: () => Navigator.pop(context),
          child: const Text('返回上一页'),
        ),
      ),
    );
  }
}`,
    demoScene: 'push 入栈新页面，pop 返回上一页。',
    demoNotes: ['新项目推荐 go_router 类型安全路由', 'pushReplacement 替换当前路由'],
  },

  // ── 异步构建 ──
  {
    id: 'FutureBuilder', label: '异步构建', category: 'async',
    desc: '根据 Future 快照异步构建 UI。',
    props: ['future', 'builder', 'initialData'],
    code: 'FutureBuilder(future: fetch(), builder: (c, s) => ...)',
    demoScene: '接口请求、本地读取完成后展示数据。',
    demoState: `  late final Future<String> _future = Future.delayed(
    const Duration(seconds: 2),
    () => '加载完成的数据',
  );`,
    demoBody: `FutureBuilder<String>(
        future: _future,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          if (snapshot.hasError) {
            return Center(child: Text('错误：\${snapshot.error}'));
          }
          return Center(
            child: Text(snapshot.data ?? '', style: const TextStyle(fontSize: 18)),
          );
        },
      )`,
    demoNotes: ['检查 connectionState / hasError / hasData', 'future 不要放在 build 里每次重建'],
  },
  {
    id: 'StreamBuilder', label: '流式构建', category: 'async',
    desc: '根据 Stream 快照实时构建 UI。',
    props: ['stream', 'builder', 'initialData'],
    code: 'StreamBuilder(stream: stream, builder: (c, s) => Text("${s.data}"))',
    demoScene: '实时计数、WebSocket、Firebase 监听。',
    demoState: `  final Stream<int> _stream = Stream.periodic(
    const Duration(seconds: 1),
    (count) => count,
  ).take(100);`,
    demoBody: `StreamBuilder<int>(
        stream: _stream,
        initialData: 0,
        builder: (context, snapshot) {
          return Center(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                const Text('实时计数'),
                Text('\${snapshot.data}', style: const TextStyle(fontSize: 48, fontWeight: FontWeight.bold)),
              ],
            ),
          );
        },
      )`,
    demoNotes: ['适合持续更新的数据源', '记得在页面销毁时取消 Stream 订阅（如用 StreamController）'],
  },

  // ── 动画与变换 ──
  {
    id: 'AnimatedContainer', label: '动画容器', category: 'animation',
    desc: '属性变化时自动过渡动画的容器。',
    props: ['duration', 'curve', 'width', 'height', 'decoration', 'child'],
    code: 'AnimatedContainer(duration: Duration(milliseconds: 300), width: w, color: c)',
    demoScene: '展开/收起、颜色切换、尺寸变化的平滑过渡。',
    demoState: '  bool _expanded = false;',
    demoBody: `GestureDetector(
        onTap: () => setState(() => _expanded = !_expanded),
        child: AnimatedContainer(
          duration: const Duration(milliseconds: 350),
          curve: Curves.easeInOut,
          width: _expanded ? 240 : 120,
          height: 100,
          decoration: BoxDecoration(
            color: _expanded ? Colors.indigo : Colors.grey.shade400,
            borderRadius: BorderRadius.circular(_expanded ? 24 : 12),
          ),
          alignment: Alignment.center,
          child: Text(_expanded ? '点击收起' : '点击展开', style: const TextStyle(color: Colors.white)),
        ),
      )`,
    demoNotes: ['修改 width/height/color/borderRadius 等会自动动画', '比 AnimatedWidget 更简单'],
  },
  {
    id: 'AnimatedOpacity', label: '透明度动画', category: 'animation',
    desc: '透明度渐变动画。',
    props: ['opacity', 'duration', 'child', 'curve'],
    code: 'AnimatedOpacity(opacity: visible ? 1 : 0, duration: Duration(milliseconds: 250), child: ...)',
    demoScene: '淡入淡出、显示/隐藏过渡。',
    demoState: '  bool _visible = true;',
    demoBody: `Column(
        children: [
          AnimatedOpacity(
            opacity: _visible ? 1.0 : 0.0,
            duration: const Duration(milliseconds: 400),
            child: Container(
              width: double.infinity,
              padding: const EdgeInsets.all(20),
              color: Colors.teal.shade100,
              child: const Text('我会淡入淡出'),
            ),
          ),
          const SizedBox(height: 16),
          ElevatedButton(
            onPressed: () => setState(() => _visible = !_visible),
            child: Text(_visible ? '隐藏' : '显示'),
          ),
        ],
      )`,
    demoNotes: ['opacity 为 0 时仍占位（除非配合 Visibility）', 'duration 控制动画时长'],
  },
  {
    id: 'Hero', label: '共享元素', category: 'animation',
    desc: '共享元素转场动画。',
    props: ['tag', 'child', 'flightShuttleBuilder'],
    code: "Hero(tag: 'avatar', child: CircleAvatar(...))",
    demoScene: '列表缩略图 → 详情大图的无缝过渡。',
    demo: `import 'package:flutter/material.dart';

void main() => runApp(const _DemoApp());

class _DemoApp extends StatelessWidget {
  const _DemoApp();
  @override
  Widget build(BuildContext context) {
    return MaterialApp(home: const _HeroListPage());
  }
}

class _HeroListPage extends StatelessWidget {
  const _HeroListPage();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Hero 示例')),
      body: GridView.builder(
        padding: const EdgeInsets.all(16),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2, crossAxisSpacing: 12, mainAxisSpacing: 12),
        itemCount: 4,
        itemBuilder: (context, index) {
          final tag = 'hero-$index';
          return GestureDetector(
            onTap: () => Navigator.push(context, MaterialPageRoute(
              builder: (_) => _HeroDetailPage(tag: tag, index: index),
            )),
            child: Hero(
              tag: tag,
              child: ClipRRect(
                borderRadius: BorderRadius.circular(12),
                child: Image.network('https://picsum.photos/200/200?random=$index', fit: BoxFit.cover),
              ),
            ),
          );
        },
      ),
    );
  }
}

class _HeroDetailPage extends StatelessWidget {
  const _HeroDetailPage({required this.tag, required this.index});
  final String tag;
  final int index;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(),
      body: Center(
        child: Hero(
          tag: tag,
          child: Image.network('https://picsum.photos/400/400?random=$index'),
        ),
      ),
    );
  }
}`,
    demoScene: '两页面间相同 tag 的组件产生飞行过渡动画。',
    demoNotes: ['两页的 Hero tag 必须唯一且一致', '常用于图片、头像放大'],
  },
  {
    id: 'Transform', label: '变换', category: 'animation',
    desc: '对子组件进行矩阵变换（旋转、缩放等）。',
    props: ['transform', 'alignment', 'child'],
    code: 'Transform.rotate(angle: 0.2, child: Icon(Icons.sync))',
    demoScene: '旋转图标、翻转卡片、缩放效果。',
    demoState: '  double _angle = 0;',
    demoBody: `Column(
        children: [
          Transform.rotate(
            angle: _angle,
            child: const Icon(Icons.sync, size: 64, color: Colors.indigo),
          ),
          const SizedBox(height: 20),
          Slider(
            min: 0,
            max: 6.28,
            value: _angle,
            onChanged: (v) => setState(() => _angle = v),
          ),
          const Text('拖动滑块旋转图标'),
        ],
      )`,
    demoNotes: ['也可用 Transform.scale / Transform.translate', '旋转弧度 = 角度 × π / 180'],
  },
  {
    id: 'Opacity', label: '透明度', category: 'animation',
    desc: '设置子组件透明度（无动画）。',
    props: ['opacity', 'child', 'alwaysIncludeSemantics'],
    code: 'Opacity(opacity: 0.5, child: Text("半透明"))',
    demoScene: '禁用态、蒙层、临时降低视觉权重。',
    demoState: '  double _opacity = 1.0;',
    demoBody: `Column(
        children: [
          Opacity(
            opacity: _opacity,
            child: Container(
              width: double.infinity,
              padding: const EdgeInsets.all(20),
              color: Colors.orange.shade100,
              child: const Text('透明度随滑块变化'),
            ),
          ),
          Slider(
            value: _opacity,
            onChanged: (v) => setState(() => _opacity = v),
          ),
        ],
      )`,
    demoNotes: ['无过渡动画，瞬间变化', '需要动画用 AnimatedOpacity'],
  },
  {
    id: 'Visibility', label: '可见性', category: 'animation',
    desc: '控制子组件可见性，可保留占位。',
    props: ['visible', 'child', 'replacement', 'maintainSize'],
    code: 'Visibility(visible: show, child: Text("内容"))',
    demoScene: '条件显示/隐藏，可保留布局占位。',
    demoState: '  bool _show = true;',
    demoBody: `Column(
        children: [
          Visibility(
            visible: _show,
            replacement: Container(
              height: 60,
              alignment: Alignment.center,
              color: Colors.grey.shade200,
              child: const Text('已隐藏（显示占位）'),
            ),
            child: Container(
              height: 60,
              alignment: Alignment.center,
              color: Colors.green.shade100,
              child: const Text('可见内容'),
            ),
          ),
          const SizedBox(height: 12),
          SwitchListTile(
            title: const Text('显示内容'),
            value: _show,
            onChanged: (v) => setState(() => _show = v),
          ),
        ],
      )`,
    demoNotes: ['maintainSize 可保留隐藏前的空间', 'replacement 为隐藏时显示的替代组件'],
  },

  // ── 反馈与弹层 ──
  {
    id: 'AlertDialog', label: '对话框', category: 'feedback',
    desc: 'Material 警告对话框。',
    props: ['title', 'content', 'actions', 'shape'],
    code: 'showDialog(context: context, builder: (_) => AlertDialog(...))',
    demoScene: '确认删除、提示信息、二次确认。',
    demo: `import 'package:flutter/material.dart';

void main() => runApp(const _DemoApp());

class _DemoApp extends StatelessWidget {
  const _DemoApp();
  @override
  Widget build(BuildContext context) {
    return MaterialApp(home: const _DialogDemoPage());
  }
}

class _DialogDemoPage extends StatelessWidget {
  const _DialogDemoPage();

  Future<void> _showConfirmDialog(BuildContext context) async {
    final result = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('确认删除'),
        content: const Text('删除后无法恢复，是否继续？'),
        actions: [
          TextButton(onPressed: () => Navigator.pop(context, false), child: const Text('取消')),
          FilledButton(onPressed: () => Navigator.pop(context, true), child: const Text('删除')),
        ],
      ),
    );
    if (context.mounted && result == true) {
      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('已删除')));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('AlertDialog 示例')),
      body: Center(
        child: ElevatedButton(
          onPressed: () => _showConfirmDialog(context),
          child: const Text('打开确认对话框'),
        ),
      ),
    );
  }
}`,
    demoScene: '需要用户确认的重要操作。',
    demoNotes: ['用 showDialog 弹出，Navigator.pop 关闭', 'barrierDismissible 控制点击遮罩是否关闭'],
  },
  {
    id: 'SnackBar', label: '轻提示', category: 'feedback',
    desc: '底部轻提示条。',
    props: ['content', 'action', 'duration', 'behavior'],
    code: 'ScaffoldMessenger.of(context).showSnackBar(SnackBar(...))',
    demoScene: '操作成功/失败反馈、可撤销提示。',
    demo: `import 'package:flutter/material.dart';

void main() => runApp(const _DemoApp());

class _DemoApp extends StatelessWidget {
  const _DemoApp();
  @override
  Widget build(BuildContext context) {
    return MaterialApp(home: const _SnackBarDemoPage());
  }
}

class _SnackBarDemoPage extends StatelessWidget {
  const _SnackBarDemoPage();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('SnackBar 示例')),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            ScaffoldMessenger.of(context).showSnackBar(
              SnackBar(
                content: const Text('文件已保存'),
                action: SnackBarAction(
                  label: '撤销',
                  onPressed: () {},
                ),
                behavior: SnackBarBehavior.floating,
                duration: const Duration(seconds: 3),
              ),
            );
          },
          child: const Text('显示 SnackBar'),
        ),
      ),
    );
  }
}`,
    demoScene: '非阻塞式操作结果反馈。',
    demoNotes: ['通过 ScaffoldMessenger 显示', 'floating 行为可悬浮在内容上方'],
  },
  {
    id: 'BottomSheet', label: '底部面板', category: 'feedback',
    desc: '底部弹出面板。',
    props: ['builder', 'isScrollControlled', 'shape'],
    code: 'showModalBottomSheet(context: context, builder: (_) => ...)',
    demoScene: '分享面板、筛选器、操作菜单。',
    demo: `import 'package:flutter/material.dart';

void main() => runApp(const _DemoApp());

class _DemoApp extends StatelessWidget {
  const _DemoApp();
  @override
  Widget build(BuildContext context) {
    return MaterialApp(home: const _SheetDemoPage());
  }
}

class _SheetDemoPage extends StatelessWidget {
  const _SheetDemoPage();

  void _openSheet(BuildContext context) {
    showModalBottomSheet(
      context: context,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      builder: (context) => Padding(
        padding: const EdgeInsets.fromLTRB(24, 16, 24, 32),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(width: 40, height: 4, decoration: BoxDecoration(color: Colors.grey.shade300, borderRadius: BorderRadius.circular(2))),
            const SizedBox(height: 20),
            const Text('选择操作', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            ListTile(leading: const Icon(Icons.share), title: const Text('分享'), onTap: () => Navigator.pop(context)),
            ListTile(leading: const Icon(Icons.link), title: const Text('复制链接'), onTap: () => Navigator.pop(context)),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('BottomSheet 示例')),
      body: Center(
        child: ElevatedButton(
          onPressed: () => _openSheet(context),
          child: const Text('打开底部面板'),
        ),
      ),
    );
  }
}`,
    demoScene: '从底部滑出的模态操作面板。',
    demoNotes: ['isScrollControlled: true 可全屏高度', '顶部加拖拽条提升体验'],
  },
  {
    id: 'CircularProgressIndicator', label: '圆形加载', category: 'feedback',
    desc: '圆形加载指示器。',
    props: ['value', 'strokeWidth', 'color', 'backgroundColor'],
    code: 'CircularProgressIndicator(strokeWidth: 3)',
    demoScene: '页面加载中、按钮提交中。',
    demoBody: `Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: const [
          CircularProgressIndicator(),
          SizedBox(height: 24),
          CircularProgressIndicator(value: 0.65, strokeWidth: 6),
          SizedBox(height: 8),
          Text('上方：不确定进度 / 下方：65%'),
        ],
      )`,
    demoNotes: ['value 为 null 时不确定进度（旋转）', '可放按钮 onPressed: null 旁表示加载'],
  },
  {
    id: 'LinearProgressIndicator', label: '线性进度', category: 'feedback',
    desc: '线性进度条。',
    props: ['value', 'color', 'backgroundColor', 'minHeight'],
    code: 'LinearProgressIndicator(value: 0.65)',
    demoScene: '下载进度、任务完成度、顶部加载条。',
    demoState: '  double _progress = 0.35;',
    demoBody: `Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('下载进度 \${(_progress * 100).round()}%'),
          const SizedBox(height: 8),
          ClipRRect(
            borderRadius: BorderRadius.circular(4),
            child: LinearProgressIndicator(value: _progress, minHeight: 8),
          ),
          const SizedBox(height: 16),
          ElevatedButton(
            onPressed: () => setState(() => _progress = (_progress + 0.15).clamp(0.0, 1.0)),
            child: const Text('模拟进度 +15%'),
          ),
        ],
      )`,
    demoNotes: ['value 为 null 时为不确定进度动画', '可放在 AppBar bottom 做顶部加载'],
  },

  // ── 工具与其他 ──
  {
    id: 'Theme', label: '主题', category: 'other',
    desc: '向下传递 ThemeData 主题配置。',
    props: ['data', 'child'],
    code: 'Theme(data: Theme.of(context).copyWith(...), child: child)',
    demoScene: '局部覆盖颜色、文字主题。',
    demoBody: `Theme(
        data: Theme.of(context).copyWith(
          colorScheme: ColorScheme.fromSeed(seedColor: Colors.purple),
        ),
        child: Builder(
          builder: (context) => Column(
            children: [
              Text('紫色主题文字', style: Theme.of(context).textTheme.titleLarge),
              const SizedBox(height: 12),
              ElevatedButton(onPressed: () {}, child: const Text('紫色主题按钮')),
            ],
          ),
        ),
      )`,
    demoNotes: ['只影响子树', '全局主题在 MaterialApp.theme 设置'],
  },
  {
    id: 'MediaQuery', label: '媒体查询', category: 'other',
    desc: '读取屏幕尺寸、安全区、文字缩放等信息。',
    props: ['data', 'child'],
    code: 'final size = MediaQuery.sizeOf(context);',
    demoScene: '响应式布局、读取安全区 padding。',
    demoBody: `Builder(
        builder: (context) {
          final size = MediaQuery.sizeOf(context);
          final padding = MediaQuery.paddingOf(context);
          return Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('屏幕宽度：\${size.width.toStringAsFixed(0)} px'),
              Text('屏幕高度：\${size.height.toStringAsFixed(0)} px'),
              Text('顶部安全区：\${padding.top.toStringAsFixed(0)} px'),
              Text('底部安全区：\${padding.bottom.toStringAsFixed(0)} px'),
              Text('文字缩放：\${MediaQuery.textScalerOf(context).scale(1).toStringAsFixed(2)}'),
            ],
          );
        },
      )`,
    demoNotes: ['sizeOf / paddingOf 是 Flutter 3.10+ 推荐写法', '可用于平板/手机布局分支'],
  },
  {
    id: 'LayoutBuilder', label: '布局构建', category: 'other',
    desc: '根据父约束动态构建子组件。',
    props: ['builder'],
    code: 'LayoutBuilder(builder: (context, constraints) => ...)',
    demoScene: '根据可用宽度决定列数、卡片尺寸。',
    demoBody: `LayoutBuilder(
        builder: (context, constraints) {
          final cols = constraints.maxWidth > 400 ? 3 : 2;
          final itemWidth = (constraints.maxWidth - (cols - 1) * 12) / cols;
          return Wrap(
            spacing: 12,
            runSpacing: 12,
            children: List.generate(cols * 2, (i) => Container(
              width: itemWidth,
              height: 60,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: Colors.indigo.shade50,
                borderRadius: BorderRadius.circular(8),
              ),
              child: Text('列数 $cols · 项 $i'),
            )),
          );
        },
      )`,
    demoNotes: ['constraints.maxWidth 是可用最大宽度', 'GridView 平分宽度常用此组件'],
  },
  {
    id: 'Builder', label: '上下文构建', category: 'other',
    desc: '获取 BuildContext 的辅助 Builder。',
    props: ['builder'],
    code: 'Builder(builder: (context) => Text(Theme.of(context).platform.name))',
    demoScene: '在已有 build 方法内获取新的 context 作用域。',
    demoBody: `Builder(
        builder: (context) {
          final theme = Theme.of(context);
          return Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              color: theme.colorScheme.primaryContainer,
              borderRadius: BorderRadius.circular(12),
            ),
            child: Text(
              '当前平台：\${theme.platform.name}',
              style: TextStyle(color: theme.colorScheme.onPrimaryContainer),
            ),
          );
        },
      )`,
    demoNotes: ['解决 context 不在子树中的问题', 'Theme、MediaQuery 局部读取常用'],
  },
];

// PageView demo 需要辅助方法 — 注入到 buildFullDemo 前处理
components.find(c => c.id === 'PageView').demoMethods += `
  Widget _banner(String text, Color color) {
    return Container(
      margin: const EdgeInsets.symmetric(horizontal: 8),
      decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(16)),
      alignment: Alignment.center,
      child: Text(text, style: const TextStyle(color: Colors.white, fontSize: 22)),
    );
  }`;
