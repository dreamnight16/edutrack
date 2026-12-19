'use client';

import { useEffect, useRef } from 'react';
import { Icon } from '@/components/shared/Icon';
import { getTrackById } from '@/lib/tracks';
import { gradeLabel } from '@/lib/theme';
import { STATIC_DATA_NOTE } from '@/lib/site';
import type { GlobalTimelineNode } from '@/types';

interface NodeDetailPanelProps {
  node: GlobalTimelineNode;
  onClose: () => void;
}

export function NodeDetailPanel({ node, onClose }: NodeDetailPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="dndl-dialog"
      aria-labelledby="node-detail-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
    >
      <div className="dndl-dialog__head">
        <div>
          <p className="dndl-kicker">时间节点 · {gradeLabel(node.grade)}</p>
          <h2 id="node-detail-title" className="dndl-dialog__title">
            {node.event}
          </h2>
        </div>
        <button
          type="button"
          className="dndl-btn dndl-btn--icon dndl-btn--sm"
          onClick={onClose}
          aria-label="关闭详情"
        >
          <Icon name="close" />
        </button>
      </div>
      <div className="dndl-dialog__body">
        <dl className="dndl-kv ed-defs">
          <div>
            <dt>时间</dt>
            <dd className="dndl-mono">
              {gradeLabel(node.grade)} · {node.month} 月
            </dd>
          </div>
          {node.deadline ? (
            <div>
              <dt>标注截止</dt>
              <dd>
                <span className="ed-flag">截止 {node.deadline}</span>
              </dd>
            </div>
          ) : null}
          <div>
            <dt>要做什么</dt>
            <dd>{node.action}</dd>
          </div>
          <div>
            <dt>关联赛道</dt>
            <dd className="ed-tags">
              {node.tracks.map((trackId) => (
                <span key={trackId} className="dndl-tag ed-tag">
                  {getTrackById(trackId)?.name ?? trackId}
                </span>
              ))}
            </dd>
          </div>
        </dl>
        <p className="ed-dialog-note">
          {STATIC_DATA_NOTE}
          {node.deadline ? ' 截止日期为静态标注，请以官方公告为准。' : ''}
        </p>
      </div>
      <div className="dndl-dialog__foot">
        <button type="button" className="dndl-btn dndl-btn--outline" onClick={onClose}>
          关闭详情
        </button>
      </div>
    </dialog>
  );
}
